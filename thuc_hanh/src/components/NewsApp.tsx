import React, { useEffect, useState } from "react";
import axios from "axios";
import { News } from "../types/News";

const NewsApp: React.FC = () => {
  const [articles, setArticles] = useState<News[]>([]);

  useEffect(() => {
    axios.get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then(res => setArticles(res.data.results))
      .catch(() => alert("Không thể tải dữ liệu tin tức!"));
  }, []);

  return (
  <div className="container">
    <h2>📰 Tin tức vũ trụ</h2>
    {articles.map(article => (
      <div key={article.id} className="news-card">
        <img src={article.image_url} alt={article.title} />
        <div className="news-content">
          <h3>{article.title}</h3>
          <p>{article.summary}</p>
          <a href={article.url} className="news-link" target="_blank" rel="noreferrer">
            Đọc bài gốc
          </a>
          <p><small>Ngày đăng: {new Date(article.published_at).toLocaleDateString()}</small></p>
        </div>
      </div>
    ))}
  </div>
);

};

export default NewsApp;
