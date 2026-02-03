import * as dotenv from "dotenv"
export default ()=>{
    if(process.env.test_env){
        dotenv.config({
            path:`.env.${process.env.test_env}`,
            override : true
        })

    }
   
}