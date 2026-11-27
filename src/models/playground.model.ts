
import {
    Schema,
    Types,
    InferSchemaType,
    HydratedDocument,
    model,
    models,
    Model
} from "mongoose";

// Individual file schema
const fileSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    language: {
        type: String,
        required: true,
        enum: ["html", "css", "javascript", "python"],
    },
    content: {
        type: String,
        default: "",
    }
});

// Main project schema
const playgroundSchema = new Schema({
    // Common properties
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    user: {
        type: Types.ObjectId,
        ref: "users",
        required: true,
    },

    // Project configuration
    projectType: {
        type: String,
        required: true,
        enum: [
            "html-css",
            "html-css-javascript",
            "javascript",
            "python",
        ],
    },

    // Project files
    files: {
        type: [fileSchema],
        default: [],
    },

    // Additional properties
    views: {
        type: Number,
        default: 0,
        min: 0,
    },
    isPublic: {
        type: Boolean,
        default: false,
    },

}, {
    timestamps: true,
});

export type PlaygroundType =
    InferSchemaType<typeof playgroundSchema>;

export type PlaygroundDocument =
    HydratedDocument<PlaygroundType>;

const Playground =
    (models.Playground as Model<PlaygroundType>) ||
    model<PlaygroundType>("Playground", playgroundSchema);

export default Playground;
