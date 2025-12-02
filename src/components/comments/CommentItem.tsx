import style from './comments.module.css'
import { FaEdit, FaTrash } from 'react-icons/fa';


const CommentItem = () => {
    return (
        <div className={style.comment_item}>
            <div className={style.person_info}>
                <strong className={style.name}>Yousef</strong>
                <span className= {style.date}>1/1/2025</span>
            </div>

            <p className={style.comment_phrase}>Thanks for this article </p>

            <div className={style.icons}>
            <FaEdit  className={style.icon_edit}/>
            <FaTrash className={style.icon_delete}/>
            </div>
        </div>
    )
}

export default CommentItem