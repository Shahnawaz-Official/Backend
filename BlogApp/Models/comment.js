const {Schema,model}= require("mongoose")

 const commentScema = new Schema({
    content :{
        type:String,
        rewuired : true,  
    },
    blogId: {
      type: Schema.Types.ObjectId,
      ref: "blog",
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "user",
    },
 },{timestamps : true})
 const Comment = model("comment", commentScema);
 
 module.exports = Comment;