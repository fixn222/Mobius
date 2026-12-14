import mongoos, { Schema, Document } from "mongoose";

const NoteSchema = new Schema(
  {
    note: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoos.model("Note", NoteSchema);
