import type { Metadata } from "next";
import styles from './articles.module.css'
import ArticleItem from '@/components/articles/ArticleItem';
import { Article } from '@/utils/types';
import SearchInputForm from "@/components/articles/SearchInputForm";
import ArticlesPaginate from "@/components/articles/ArticlesPaginate";



type TArticles = Array<Article>;

const ArticlesPage = async () => {

    /* dalay 10s for display loading page before display this page : */
    await new Promise((resolve) => setTimeout(resolve , 10000));

    /* Fetching Data : */
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');  //response: Response

    /* Error Handing */
    if (!response.ok){
        throw new Error("Failed to fetch articles");
    }

    const articles: TArticles = await response.json(); // before articles: any
    console.log('articles' , articles);// display the result in terminal server when click the page in browser..

    return (
        <section className="container articles_page">

            {/* search input Box  */}
            <SearchInputForm/>

            {/* list of six articles */} 
            <div className={styles.All_articles}>
                {
                    articles.slice(0,6).map((item, index) => {
                        return (
                            <ArticleItem key={index} article={item} />
                        )
                    })
                }
            </div>

            {/* pagination */}
            <ArticlesPaginate/>
        </section>
    )
}

export default ArticlesPage;

export const metadata: Metadata = {
    title: "Articles Page",
    description: "Articles about programming",
};


