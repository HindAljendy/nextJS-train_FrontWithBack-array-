import styles from './article.module.css'

const pages = [1, 2, 3, 4, 5];

const ArticlesPaginate = () => {
    return (
        <div className={styles.pagination_articles}>
            <div className={styles.page_num}>Prev</div>

            {pages.map(page => (
                <div key={page} className={styles.page_num}>{page}</div>
            ))}
            
            <div className={styles.page_num}>Next</div>
        </div>
    )
}

export default ArticlesPaginate