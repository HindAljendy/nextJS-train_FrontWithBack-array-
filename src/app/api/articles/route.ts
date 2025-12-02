import { articles } from "@/utils/data";
import { CreateNewArticleDto } from "@/utils/dtos";
import { Article } from "@/utils/types";
import { createArticleSchema } from "@/utils/validationSchemas";
import { NextRequest, NextResponse } from "next/server";

/* Route Handler ( Function Handle HTTP Request ) */


/**
    * @method GET
    * @route  ~/api/articles
    * @desc   Get All Articles
    * @access public
*/
export function GET(request: NextRequest) {
    //console.log(request);
    return NextResponse.json(articles, { status: 200 });
}



/**
    * @method POST
    * @route  ~/api/articles
    * @desc   Greate New Article
    * @access public
*/
export async function POST(request: NextRequest) {
    const data = (await request.json()) as CreateNewArticleDto;
    console.log({ data });

    /* Zod validation library : */

    const validation = createArticleSchema.safeParse(data);
    if (!validation.success) {
        return NextResponse.json({ error : validation.error.issues}, { status: 400 });
    }


    /* validation on inputs : (data)*/
    /*  if (data.title === '' || data.title.length < 2 ){
        return  NextResponse.json({  message: 'Title is Requried'  }, { status: 400 });
    }
    if (data.body === '' || data.body.length < 2 || typeof data.body !=='string' ){
    return  NextResponse.json({  message: 'Body is Requried' }, { status: 400 });
    }
  */

    /* اضافة المقال الجديد في articles array */
    const newArticle: Article = {
        id: articles.length + 1,
        userId: 200,
        title: data.title,
        body: data.body
    }
    articles.push(newArticle);

    return NextResponse.json({ newArticle, message: 'craeted Successfully' }, { status: 201 });
}
