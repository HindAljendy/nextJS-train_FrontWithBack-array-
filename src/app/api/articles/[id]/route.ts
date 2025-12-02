import { articles } from "@/utils/data";
import { UpdateArticleDto } from "@/utils/dtos";
import { NextRequest, NextResponse } from "next/server";



interface Tprops {
    params: { id: string };
}

/**
    * @method GET
    * @route  ~/api/articles/:id
    * @desc   Get Single Article By Id
    * @access public
*/
export function GET(request: NextRequest, { params }: Tprops) {
    // console.log(props);    => { params: { id: '1' } }

    const article = articles.find(a => a.id === parseInt(params.id));

    if (!article) {
        return NextResponse.json({ message: "article not found" }, { status: 400 });
    }

    return NextResponse.json(article, { status: 200 });
}

/**
    * @method PUT
    * @route  ~/api/articles/:id
    * @desc   Update Article By Id
    * @access public
*/
export async function PUT(request: NextRequest, { params }: Tprops) {
    // console.log(props);    => { params: { id: '1' } }

    const article = articles.find(a => a.id === parseInt(params.id));
    if (!article) {
        return NextResponse.json({ message: "article not found" }, { status: 400 });
    }

    const data = (await request.json()) as UpdateArticleDto;
    console.log(data);
    return NextResponse.json({ message: "Update Successfuly" }, { status: 200 });
}

/**
    * @method DELETE
    * @route  ~/api/articles/:id
    * @desc   Delete Article By Id
    * @access public
*/
export  function DELETE(request: NextRequest, { params }: Tprops) {
    // console.log(props);    => { params: { id: '1' } }

    const article = articles.find(a => a.id === parseInt(params.id));
    if (!article) {
        return NextResponse.json({ message: "article not found" }, { status: 400 });
    }

    return NextResponse.json({ message: "Deleted Successfuly" }, { status: 200 });
}

