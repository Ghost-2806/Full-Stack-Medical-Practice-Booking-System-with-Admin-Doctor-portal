import jwt from 'jsonwebtoken'

//authUser authentication middleware

const authUser = async (req,res,next)=>{

try {

    const {token} = req.headers

    if (!token){

        return res.json({ success: false, message: 'Not authorized Login Again' })
    }

    const token_decode = jwt.verify(token,process.env.JWT_SECRET)

    if (!token_decode || !token_decode.id) {
        return res.json({ success: false, message: 'Invalid token' })
    }

    // Initialize req.body if it doesn't exist
    if (!req.body) {
        req.body = {}
    }

    req.body.userId = token_decode.id

    next()
    
} catch (error) {

     console.log('Auth error:', error)
        res.json({ success: false, message: error.message })
    
}
         
       
}   
export default authUser