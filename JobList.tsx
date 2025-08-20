import React, { useEffect, useState } from "react";
import { Job } from "./types";
import JobFilter from "./JobFilter";
import JobItem from "./JobItem";
import { useJobs } from "./useJobs";

const JobList = () => {
  const [filter, setFilter] = useState("");

  // I can use tanstack query or react-query here, but for simplicity, I will use a custom hook
  // to fetch jobs from a mock API.
  // This hook will handle loading state and error handling.
  const { jobs, loading, error } = useJobs();

  const filteredJobs = filter ? jobs.filter((j) => j.type === filter) : jobs;


  // I can use custom Lottiefiles animations here, but for simplicity, I will just show loading and error messages.
  if (loading) return <div>Loading...</div>;
  if (error) return <div>⚠️ {error}</div>;

  return (
    <div>
      <h2>Job Board</h2>
      <JobFilter filter={filter} setFilter={setFilter} />
      {filteredJobs.length === 0 ? (
        <div>No jobs found.</div>
      ) : (
        <ul>
          {filteredJobs.map((job) => (
            <JobItem key={job.id} job={job} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default JobList;
