const mongoose=require("mongoose");
const slugify=require("slugify");

const tourSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Tour must have a name"],
        unique:true,
        trim:true,
        maxlength:[40,"The tour name must have character length less or equal to 40 "],
        minlength:[10,"The tour name must have charcater length greater than or equal to 10"]
    },
    duration:{
        type:Number,
        required:[true,"Tour must have duration"]
    },
    maxGroupSize:{
        type:Number,
        required:[true,"Tour must have group size"]
    },
    difficulty:{
        type:String,
        required:[true,"Tour must have difficulty"],
        enum:{
            values:["easy","medium","difficult"],
            message:"Values can only be easy,medium and difficult"
        }
    },
    ratingsAverage:{
        type:Number,
        default:4.5,
        min:[1,"Ratings must be greater than 0"],
        max:[5,"Ratings must be less than 6"],
        set:val=>val.toFixed(2)
    },
    ratingsQuantity:{
        type:Number,
        default:0
    },
    price:{
        type:Number,
        required:[true,"Tour must have a price"]
    },
    priceDiscount:{
        type:Number,
        validate:{
            validator:function(val){
                return val<this.price;
            },
            message:"Discount price({VALUE}) should be below regular price"
        },
    },
    summary:{
        type:String,
        trim:true,
        required:[true,"Tour must have tour description"]
    },
    description:{
        type:String,
        trim:true
    },
    imageCover:{
        type:String,
        required:[true,"Tour must have imageCover"]
    },
    images:[String],
    slug:String,
    createdAt:{
        type:Date,
        default:Date.now(),
        select:false
    },
    startDates:[Date],
    startLocation:{
        //GeoJSON
        type:{
            type:String,
            default:"Point",
            enum:["Point"]
        },
        coordinates:[Number],
        address:String,
        description:String
    },
    locations:[
        {
            type:{
                type:String,
                default:"Point",
                enum:["Point"]
            },
            coordinates:[Number],
            description:String,
            address:String,
            day:Number
        }
    ],
    guides:[
        {
            type:mongoose.Schema.ObjectId,
            ref:"User"
        
        }
    ]
},{
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
})

tourSchema.index({price:1,ratingsAverage:-1});
tourSchema.index({slug:1});
tourSchema.index({startLocation:"2dsphere"});
tourSchema.virtual("durationWeeks").get(function(){
    return this.duration/7;
})

tourSchema.virtual("reviews",{
    ref:"Review",
    foreignField:"tour",
    localField:"_id"

})

tourSchema.pre("save",function(next){
    this.slug=slugify(this.name,{lower:true});
    next();
})

tourSchema.pre(/^find/,function(next){
    this.populate({
        path:"guides",
        select:"-__v -passwordChangedAt"
    })
    next();
})

const Tour=mongoose.model("Tour",tourSchema);

module.exports=Tour;