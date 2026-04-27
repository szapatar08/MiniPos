# Mini Pos
En esta aplicacion convinamos las tecnologias Node.js y HTML, CSS y JavaScript para crear un punto de venta. Esta aplicacion permite agregar productos al carrito, calcular el subtotal, el IVA, el descuento y el total. Tambien permite eliminar productos del carrito.

Para poder usar la aplicacion, se debe tener Node.js instalado y luego ejecutar los siguientes comandos:

```bash
cd server
npm install
npm run dev
cd ../client
npx live-server
```

## Arquitectura
En la acquitectura quise seguir un patrón que he visto mucho en las aplicaciones web hechas con Node.js y HTML, CSS y JavaScript. Una carpeta llamada `clients` que es donde se almacena el codigo HTML, CSS y JavaScript. Alli es donde se hacen peticiones a la API de Node.js por medio del async/await. Por otro lado se encuentra la carpeta `server` que es donde esta almacenada la api como tal, alli segui una estructura en capas que a groso modo funciona de la siguiente manera:

    - La capa de modelos (models) que es donde esta la estructura basica del objeto Product, junto con su funcion contructora y una funcion que nos da el subtotal del producto. 

    - Las interfaces (interfaces) que son donde se define la estructura de los datos que se van a recibir y enviar a la API, y donde se estrablecen las acciones que se pueden realizar con los productos.
    
    - Los servicios (services) alli encontramos dos servicios, uno que se encarga de manejar los descuentos dependiendo que los codigos que introducamos y otro que se encarga de manejar los productos, y todas las actiones que este tiene, este ereda de la interfaz 'IProductsService' que tiene la signatura de los metodos que se deben implementar.
    
    - Los view models que son la forma en como el frontent va a recibir los datos, es decir que antes de que los datos sean enviados al frontent, estos pasan por los view models que nos ayudan a estructurar los datos de mejor manera.

    - Las respuestas (responses) es la forma en como la API va a responder a las peticiones del frontent, tenemos dos respuestas predeterminadas Success y Error, esta contiene un booleano que determina el exito, la data o un mensaje.

    - Los controladores (controllers) son los que reciben las peticiones del frontent, se encargan de llamar a los servicios correspondientes y luego de enviar la respuesta al frontent.

    - Las rutas (routes) son las que definen los endpoints que va a tener la API.

    - El archivo app.ts es el que se encarga de configurar la API, estableces los middlewares y de iniciar el servidor. 

## Dependencias
Para la parte del backend utilizamos Express para el manejo de las peticiones HTTP, CORS para permitir las peticiones desde el frontent y nodemon para el reinicio automatico del servidor.

## Endpoints
- POST /cart/add -> Para añadir un nuevo producto al carrito.
- DELETE /cart/remove/:index -> Para eliminar un producto por su indice.
- GET /cart/ -> Para obtener el carrito actual.
- GET /cart?code=DESC10 -> Para obtener el carrito actual con un descuento aplicado.