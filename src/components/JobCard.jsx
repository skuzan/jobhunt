import { Link } from 'react-router-dom';
import { STATUS_OPTIONS } from '../utils/constants';

const statusLabel = (value) =>
  STATUS_OPTIONS.find((option) => option.value === value)?.label || 'Bekleyen';

const JobCard = ({ job, onDelete }) => {
  return (
    <article className="job-card">
      <div>
        <h3>{job.position}</h3>
        <p className="job-card__company">{job.company}</p>
        {job.location && <p className="job-card__meta">{job.location}</p>}
        <span className={`status status--${job.status}`}>{statusLabel(job.status)}</span>
      </div>
      <div className="job-card__actions">
        <Link className="btn btn--ghost" to={`/edit-job/${job.id}`}>
          Düzenle
        </Link>
        <button className="btn btn--danger" type="button" onClick={() => onDelete(job.id)}>
          Sil
        </button>
      </div>
    </article>
  );
};

export default JobCard;
