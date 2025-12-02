"use client";

import { useState } from "react";
import { toast } from "react-toastify";

const AddArticleForm = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const formSubmitHandler = (e: React.FormEvent) => {
        e.preventDefault();

        // validation :
        if (title === "")      return toast.error("Title is required");
        if (description === "") return toast.error("Description is required");

        console.log({ title, description });
    }


    return (
        <form onSubmit={formSubmitHandler}>
            <input
                type="text"
                name="title"
                placeholder='Enter Artilce Title'
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
                name="description"
                rows={5}
                placeholder='Enter Artilce Description'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            ></textarea>

            <button type="submit">Add</button>
        </form>
    )
}

export default AddArticleForm