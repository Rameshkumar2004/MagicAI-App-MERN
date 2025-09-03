import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Page/Home";
import Layout from "./Page/Layout";
import Dashboard from "./Page/Dashboard";
import WriteArticle from "./Page/WriteArticle";
import BlogTittle from "./Page/BlogTittle";
import RemoveBackground from "./Page/RemoveBackground";
import RemoveObject from "./Page/RemoveObject";
import GenerateImage from "./Page/GenerateImage";
import ReviewResume from "./Page/ReviewResume";
import Community from "./Page/Community";

function App() {
  return (
    <div className="">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="write-article" element={<WriteArticle />} />
          <Route path="blog-titles" element={<BlogTittle />} />
          <Route path="generate-image" element={<GenerateImage />} />
          <Route path="remove-background" element={<RemoveBackground />} />
          <Route path="remove-object" element={<RemoveObject />} />
          <Route path="review-resume" element={<ReviewResume />} />
          <Route path="community" element={<Community />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
