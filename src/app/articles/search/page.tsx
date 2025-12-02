import styles from '../articles.module.css'

interface SearchArticlePageProps {
    searchParams: { searchText: string };
}

const SearchArticlePage = ({ searchParams }: SearchArticlePageProps) => {

    //console.log("props_SearchArticlePage" , props);
    // { params: {}, searchParams: { searchText: 'javascript' } }

    return (
        <section className={`fix-height container ${styles.SearchArticlePage}`}>
            <h3 className={styles.searchText}>Search Text is {searchParams.searchText} </h3>
        </section>
    )
}

export default SearchArticlePage