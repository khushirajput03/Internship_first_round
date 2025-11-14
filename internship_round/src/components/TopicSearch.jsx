import { useState } from "react";


const topicsData = [
  { id: 1, name: "Thermodynamics", category: "Physics" },
  { id: 2, name: "Organic Chemistry", category: "Chemistry" },
  { id: 3, name: "Microeconomics", category: "Economics" },
  { id: 4, name: "Artificial Intelligence", category: "Computer Science" },
  { id: 5, name: "World History", category: "History" },
];

const TopicSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTopics = topicsData.filter((topic) =>
    topic.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h2 className="title">Topic Catalogue</h2>
      <input
        type="text"
        placeholder="Search topics..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <div className="cards-container">
        {filteredTopics.length > 0 ? (
          filteredTopics.map((topic) => (
            <div key={topic.id} className="card">
              <h3>{topic.name}</h3>
              <p>{topic.category}</p>
            </div>
          ))
        ) : (
          <p className="no-result">No topics found</p>
        )}
      </div>
    </div>
  );
};

export default TopicSearch;
