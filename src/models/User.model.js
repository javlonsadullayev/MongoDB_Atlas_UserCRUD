const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        trim:true,
        required: true
    },
    first_name: {
        type: String,
        trim:true,
        required: true
    },
    last_name: {
        type: String,
        trim:true,
        required: true
    },
    age: {
        type: Number,
        min:18,
        max:35,
        required: true
    },
    gender: {
        type: String,
        trim:true,
        enum: ['male', 'female'],
        required: true
    },
    email:{
        type:String,
        match:[/^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i,"Email invalid"],
        unique:true,
        toLowerCase:true 
        
    },
    password:{
        type:String,
        trim:true,
        minLength:[3,"Eng kam uzunlik 3 ta"],
        maxLength:15,
        required:[true,"Password is required"]
    }


},{
    versionKey:false,
    timestamps:true
});

module.exports = mongoose.model('User', userSchema);