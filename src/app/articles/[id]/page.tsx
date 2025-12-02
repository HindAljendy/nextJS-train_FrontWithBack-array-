import { Article } from "@/utils/types";
import styles from '../articles.module.css'
import AddCommentForm from "@/components/comments/AddCommentForm";
import CommentItem from "@/components/comments/CommentItem";

interface SingleArticlePageProps {
    params: { id: string }
}

const SingleArticlePage = async ({ params }: SingleArticlePageProps) => {

    // console.log('props', props);  =>   props { params: { id: '2' }, searchParams: {} }

    // send api request to get single article info:
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`); //response: Response
    if (!response.ok) {
        throw new Error('failed to fetch article');
    }
    const article: Article = await response.json();
    console.log('article', article);

    return (
        <section className={` container fix-height ${styles.open_article}`}>

            {/* details Article : */}
            <div className={styles.single_article}>
                <div className={styles.info}>
                    <h1>{article.title}</h1>
                    <span>1/1/2024</span>
                </div>
                <p>{article.body}</p>
            </div>

            {/* Add Comment Form */}
            <AddCommentForm/>

            {/* List of Comments */}
            <h4 className={styles.title_comments}>All Comments</h4>
            <CommentItem/>
            <CommentItem/>
            <CommentItem/>
        </section>
    )
}

export default SingleArticlePage
