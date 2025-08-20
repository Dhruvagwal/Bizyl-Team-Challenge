import React from 'react'
import { Job } from "./types";

const JobItem = ({ job }: { job: Job }) => (
  <li>
    <strong>{job.title}</strong> ({job.type}) — ${job.salary}
  </li>
);


export default JobItem
