const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
app.use(express.json())

// All auth routes
app.use('/08_module_b/api/auth', require('./routes/authRoutes') )

// All user routes
app.use('/08_module_b/api/users', require('./routes/userRoutes'))

// All category routes
app.use('/08_module_b/api/categories', require('./routes/categoryRoutes'))


app.listen(PORT , ()=>{
    console.log(`server running on port ${PORT}`)
})