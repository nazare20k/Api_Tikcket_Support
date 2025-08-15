import { routes } from "../routes/index.js"
import { Database } from "../database/database.js"
import { extractqueryParams } from "../utils/extractQueryParams.js"

const database = new Database()

// const objeto = {
//     endereço:{
//         rua: "Rua dos bobos",
//         numero: 12
//     }, 
//     nome:"jao",
//     telefone: {
//         ddd: 11,
//         numero: 999999999
//     }
// }

// const {nome} = objeto
// // console.log(`DDD: ${telefone.ddd} NUMERO: ${telefone.numero}`)
// console.log(nome)


export function routeHandler(request, response) {   
    

    const route = routes.find((route) => {

        return route.method === request.method && route.path.test( request.url)
        
    })
    

    if (route) {
        const routeParams = request.url.match(route.path)
        const {query, ...params}  = routeParams.groups

        request.params = {...params} 
        request.query = query ? extractqueryParams(query) : {}
     
        return route.controller({request, response, database})
    }

    return response.writeHead(404).end()

    
}