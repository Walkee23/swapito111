import React from "react";
import { Link } from "react-router-dom";

export default function NotFound(){
  return (
    <div className="container" style={{textAlign:"center", padding:"80px 0"}}>
      <h2>Page not found</h2>
      <p className="tag">The page you’re looking for doesn’t exist.</p>
      <Link className="btn" to="/">Back to Home</Link>
    </div>
  );
}
