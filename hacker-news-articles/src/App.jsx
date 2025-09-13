import { useState, useEffect } from "react"
import Card from "./components/Card"
import Loading from "./components/Loading";


function App() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function fetchArticles() {
    const response = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json?print=pretty");
    const data = await response.json();
    return data;
  }


  useEffect(() => {
    async function getArticles() {
      const articlesArray = await fetchArticles();
      setIsLoading(false);
      setArticles(articlesArray.slice(1, 6));
    }
    getArticles();
  }, []);



  return (
    <main>
      {isLoading 
      ? <Loading />
      : articles.map(article => {
          return  <Card article={article} />
        })
      }
    </main>
  )
}

export default App
