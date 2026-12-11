---
name: "Principio YAGNI en la práctica"
title: "Principio YAGNI: un caso real con Redis | Nimbel Code"
description: "YAGNI aplicado a un caso real: por qué no desplegamos Redis antes de tiempo y cómo dejamos el código listo para cambiarlo en minutos."
datePublished: "2026-12-11"
author: albert
h1: "Principio YAGNI en la práctica: no montes hoy lo que necesitarás mañana"
---

**El principio YAGNI (del inglés *You Aren't Gonna Need It*, «no lo vas a necesitar») dice que no hay que construir nada hasta que haga falta.** Aplicarlo no significa dejar de prepararte: ante un servicio que todavía no necesitas, no lo despliegues; define qué le pides con una interfaz pequeña, haz que todo tu código hable solo con esa interfaz y empieza con la implementación más simple que cumpla. Cuando el crecimiento lo pida, escribes la implementación con el servicio real y cambias una línea de configuración.

## ¿Qué es el principio YAGNI?

Es un principio de desarrollo de software, nacido de la programación extrema (XP), que dice que no se añade una funcionalidad hasta que hace falta. Su objetivo es evitar la sobreingeniería: código, servicios y configuración que se pagan y se mantienen sin aportar nada todavía. El matiz que suele perderse es que YAGNI habla de lo que construyes, no de cómo lo diseñas: no montar algo hoy no obliga a ponérselo difícil a quien tenga que montarlo mañana.

## ¿Qué problema resuelve esto?

Resuelve el dilema entre sobredimensionar hoy y reescribir mañana. Cuando un proyecto empieza, hay piezas que "todo el mundo usa" y que tu proyecto, de momento, no necesita. Montarlas ya significa pagar un servicio más, configurarlo, vigilarlo y mantenerlo, sin que aporte nada todavía. No montarlas suele significar que, el día que hagan falta, toca buscar por todo el código dónde se usaba la solución provisional y cambiarla a mano.

Hay una tercera vía, y es la que usamos en [Nimbel](/sobre-nimbel-code/): decidir ahora **cómo** vas a usar esa pieza y dejar para más adelante **qué** pieza usas.

## ¿Cuándo hace falta una base de datos en memoria como Redis?

Hace falta cuando tu aplicación lee una y otra vez los mismos datos de la base de datos y esas lecturas empiezan a cargarla. Una base de datos en memoria guarda esos datos en la RAM y los devuelve en microsegundos, sin tocar la base de datos principal. Es lo que se llama una caché.

Eso nos pasó en un backend que desarrollamos y mantenemos. Para saber si la sesión de un usuario seguía siendo válida (por ejemplo, si le habían cambiado los permisos o había cerrado sesión en otro dispositivo), el servidor tenía que consultar un dato en la base de datos **en cada petición**. Eran lecturas pequeñas, pero constantes: cada clic de cada usuario sumaba una consulta más, y esa sobrecarga caía sobre la base de datos.

La solución lógica era cachear esas respuestas en una base de datos en memoria, y la opción que la industria da por buena para eso es Redis. Pero Redis es un servicio más que desplegar, asegurar, monitorizar y pagar. Con el volumen de datos que teníamos, todo cabía de sobra en la memoria del propio servidor. Montar Redis era invertir tiempo y dinero en algo que, hoy, no nos daba ninguna ventaja.

## ¿Cómo se cambia de proveedor sin tocar el resto del código?

Con el patrón adaptador: el código de la aplicación nunca habla con Redis, ni con la memoria, ni con nada concreto. Habla con una interfaz que describe lo que necesita, y detrás de esa interfaz se enchufa el proveedor que toque. Lo montamos en tres piezas (el backend está hecho con NestJS y TypeScript, pero la idea vale para cualquier lenguaje).

### 1. Una interfaz con lo mínimo

Lo primero fue preguntarnos qué necesitábamos de verdad. No era "Redis": era guardar un valor con una clave y leerlo después. Así que la interfaz tiene dos métodos y nada más:

```ts
export interface KeyValueStorage {
  get(key: string): Promise<string | undefined>;
  set(key: string, value: string): Promise<void>;
}
```

Dos detalles importan aquí. Los métodos devuelven una `Promise` aunque la memoria responda al instante, porque Redis no lo hará y no queremos cambiar a todos los que la usan el día que llegue. Y los valores son texto, porque es lo que entiende cualquier almacén clave-valor.

### 2. El adaptador más simple que funciona

La primera implementación guarda los datos en un `Map` dentro del propio servidor. Es el código entero:

```ts
@Injectable()
export class MemoryKeyValueStorage implements KeyValueStorage {
  private readonly entries = new Map<string, string>();

  async get(key: string): Promise<string | undefined> {
    return this.entries.get(key);
  }

  async set(key: string, value: string): Promise<void> {
    this.entries.set(key, value);
  }
}
```

Quince líneas, cero servicios nuevos, cero euros al mes. Y la base de datos principal deja de recibir una consulta por cada petición.

### 3. Un servicio que no sabe qué hay detrás

Encima del adaptador hay un servicio que es lo único que ve el resto de la aplicación. Se encarga de lo que no depende del proveedor: convertir los objetos a texto y separar las claves de cada módulo con un prefijo (un *namespace*), para que dos partes de la aplicación no se pisen aunque usen la misma clave.

```ts
@Injectable()
export class KeyValueStore {
  constructor(
    @Inject(KEY_VALUE_STORE_NAMESPACE) private readonly namespace: string,
    @Inject(KEY_VALUE_STORAGE) private readonly storage: KeyValueStorage,
  ) {}

  async get<T>(key: string): Promise<T | undefined> {
    const serialized = await this.storage.get(`${this.namespace}:${key}`);
    return serialized === undefined ? undefined : JSON.parse(serialized);
  }

  set<T>(key: string, value: T): Promise<void> {
    return this.storage.set(`${this.namespace}:${key}`, JSON.stringify(value));
  }
}
```

Cada módulo que lo necesita lo registra diciendo su prefijo y qué proveedor quiere. El módulo de sesiones lo hace así:

```ts
KeyValueStoreModule.register({
  namespace: 'sessions',
  provider: KeyValueStoreProvider.MEMORY,
}),
```

El servicio de sesiones recibe un `KeyValueStore` y lo usa. No sabe, ni le importa, que detrás hay un `Map`.

## ¿Qué límites tiene guardar la caché en la memoria del servidor?

Tiene tres, y ninguno es un problema hoy. Son límites que aparecerán cuando el proyecto crezca, y para ese momento ya está todo preparado:

1. **Solo funciona con una instancia del servidor.** Es el límite que manda. Hoy el backend corre en producción en una sola instancia, y por eso la caché puede vivir en su memoria. Si mañana hacen falta dos o más instancias para repartir la carga, cada una tendría su propio `Map` y no verían lo que guarda la otra. Ese día, la caché tiene que salir a un servicio compartido como Redis.
2. **La memoria se llena.** El `Map` crece dentro del servidor. Con el volumen actual ocupa muy poco; con millones de registros, se notaría.
3. **Se pierde al reiniciar.** Cada despliegue vacía la caché. Lo resolvimos en el diseño: si el dato no está en la caché, la aplicación lo trata de forma segura y la sesión se renueva sola, sin que el usuario lo note.

Lo importante es la diferencia entre un impedimento de hoy y uno de mañana. Ninguno de estos límites nos frena ahora. Si hubiéramos montado Redis desde el primer día, habríamos dedicado tiempo a algo que no aportaba nada todavía. Y como la migración ya está preparada, el día que llegue ese futuro el cambio será de minutos, no de semanas.

## ¿Qué hay que cambiar el día que haga falta Redis?

Hay que escribir un adaptador nuevo y cambiar una línea de configuración. Nada más. El adaptador de Redis sería algo así (aún no existe, porque todavía no ha hecho falta):

```ts
@Injectable()
export class RedisKeyValueStorage implements KeyValueStorage {
  constructor(private readonly redis: Redis) {}

  async get(key: string): Promise<string | undefined> {
    return (await this.redis.get(key)) ?? undefined;
  }

  async set(key: string, value: string): Promise<void> {
    await this.redis.set(key, value);
  }
}
```

Después se añade a la lista de proveedores disponibles y se cambia `KeyValueStoreProvider.MEMORY` por `KeyValueStoreProvider.REDIS` donde se registra. El servicio de sesiones y todo lo que lo usa siguen igual. Y si en lugar de Redis acabamos usando otro proveedor (Valkey, Memcached o el almacén de nuestro proveedor de nube), el proceso es exactamente el mismo.

| | Montar Redis desde el día 1 | Usar un `Map` directamente en el código | Interfaz + adaptador en memoria |
| --- | --- | --- | --- |
| Coste hoy | Un servicio más que pagar y mantener | Ninguno | Ninguno |
| Trabajo el día que haga falta escalar | Ninguno | Buscar y reescribir cada uso | Un adaptador nuevo y una línea |
| Riesgo al cambiar | — | Alto: el cambio toca toda la aplicación | Bajo: el cambio está en un solo sitio |
| Se puede probar sin servicios externos | No | Sí | Sí |

## ¿Por qué lo necesitan las empresas que están creciendo?

Porque una empresa que crece no puede permitirse ni pagar hoy la infraestructura de dentro de dos años, ni frenar dentro de dos años para reescribir lo que hizo hoy. Necesita software que cueste lo justo ahora y que esté listo para dar el siguiente paso sin obras.

Es una forma de trabajar que aplicamos a cualquier servicio de infraestructura cuyo proveedor puede cambiar: almacenamiento de archivos, envío de correos, generación de PDF o inteligencia artificial. En las pruebas automáticas, por ejemplo, usamos un proveedor de IA falso, que cumple la misma interfaz sin llamar a ningún modelo real, para no pagar ni depender de la red en cada prueba.

La regla que seguimos es sencilla: **si mañana puede cambiar quién te da el servicio, que hoy tu código no sepa quién es.**

En Nimbel Code, empresa de [desarrollo de software a medida](/), diseñamos cada proyecto para que cueste lo justo hoy y pueda crecer mañana sin reescribirlo. Si tu software paga servicios que todavía no necesita, o te preocupa que no aguante cuando crezcas, [escríbenos](/#contact) y lo vemos juntos.

## Dudas frecuentes

### ¿Qué es el patrón adaptador?

Es una forma de organizar el código en la que la aplicación habla con una interfaz genérica y cada proveedor concreto (Redis, memoria, un servicio en la nube) se conecta a través de una pieza propia, el adaptador. Cambiar de proveedor es cambiar de adaptador, no reescribir la aplicación.

### ¿Cuándo necesito Redis en mi aplicación?

Cuando tienes datos que se leen muchas veces y además se da alguna de estas tres condiciones: el backend corre en varias instancias que tienen que compartir esos datos, el volumen no cabe cómodamente en la memoria del servidor o no puedes permitirte perderlos al reiniciar. Si no se da ninguna, probablemente aún no lo necesitas.

### ¿No es esto sobreingeniería?

No, si la interfaz es pequeña. Nuestra interfaz tiene dos métodos y el adaptador en memoria, quince líneas. Sobreingeniería sería desplegar Redis sin necesitarlo, o diseñar una interfaz con veinte métodos "por si acaso".

### ¿Cuánto cuesta preparar el código así desde el principio?

Muy poco si se hace al crear la funcionalidad, porque solo hay que decidir qué métodos necesitas. Lo caro es hacerlo después, cuando la solución provisional ya está repartida por toda la aplicación.

### ¿Se puede aplicar a un proyecto que ya está en marcha?

Sí. Se crea la interfaz, se envuelve en un adaptador lo que ya existe y se sustituyen los usos uno a uno. Es lo que hacemos cuando rescatamos un proyecto que depende demasiado de un proveedor concreto.
