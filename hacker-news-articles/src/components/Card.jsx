import React, { useState, useEffect } from 'react'

function Card({article}) {
    const [articleDetails, setArticleDetails] = useState({});

    async function fetchArticleDetails(id) {
        const response = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json?print=pretty`);
        const data = await response.json();
        return data;
    }

    useEffect(() => {
        async function getArticlesDetails() {
            const articleData = await fetchArticleDetails(article);
            setArticleDetails(articleData);
        }
        getArticlesDetails();
    }, []);

    return (
        <section className='card'>
            <h1>
                <a href={articleDetails.url}>{articleDetails.title}</a>
            </h1>
            <p>{articleDetails.score} by: {articleDetails.by}</p>
        </section>
    )
}

export default Card