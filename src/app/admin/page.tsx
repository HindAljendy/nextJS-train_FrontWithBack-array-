import AddArticleForm from './AddArticleForm'
import styles from './admin.module.css'

const AdminPage = () => {
    return (
        <div className={`container fix-height ${styles.admin_page}`}>
            <div className={styles.container_formAddArticle}>
                <h2>Add New Article</h2>
                <AddArticleForm/>
            </div>
        </div>
    )
}

export default AdminPage