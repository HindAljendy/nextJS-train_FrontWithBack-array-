"use client";

import { useState } from "react";
import style from './comments.module.css'
import { toast } from "react-toastify";

const AddCommentForm = () => {
    const [text, setText] = useState("");

    const formSubmitHandler = (e: React.FormEvent) => {
        e.preventDefault();

        /* validation: */
        if(text === "") return toast.error("Please write something");
        
        console.log({ text });
    }

    return (
        <form onSubmit={formSubmitHandler} className={style.form_addComment}>
            <input
                type="text"
                name="comment"
                placeholder="Add a comment"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button type="submit">comment</button>
        </form>
    )
}

export default AddCommentForm