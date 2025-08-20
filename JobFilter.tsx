import React from 'react'

const JobFilter = ({
  filter,
  setFilter,
}: {
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
}) => (
  <div style={{ marginBottom: "1rem" }}>
    <label htmlFor="jobType">Filter by type: </label>
    <select
      id="jobType"
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    >
      <option value="">All</option>
      <option value="full-time">Full-time</option>
      <option value="part-time">Part-time</option>
      <option value="remote">Remote</option>
    </select>
  </div>
);


export default JobFilter
