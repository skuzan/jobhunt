import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { collection, getDocs } from 'firebase/firestore';
import {
  selectJobs,
  selectJobsStatus,
  setError,
  setJobs,
  setStatus,
} from '../features/jobs/jobSlice';
import { db } from '../utils/firebase';
import { STATUS_OPTIONS } from '../utils/constants';
import Loading from '../components/Loading';

const Dashboard = () => {
  const dispatch = useDispatch();
  const jobs = useSelector(selectJobs);
  const status = useSelector(selectJobsStatus);

  useEffect(() => {
    if (status === 'idle') {
      const fetchData = async () => {
        dispatch(setStatus('loading'));
        dispatch(setError(null));
        try {
          const snapshot = await getDocs(collection(db, 'jobs'));
          const data = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
          dispatch(setJobs(data));
          dispatch(setStatus('succeeded'));
        } catch (error) {
          dispatch(setError(error.message));
          dispatch(setStatus('failed'));
        }
      };

      fetchData();
    }
  }, [dispatch, status]);

  const total = jobs.length;
  const counts = jobs.reduce(
    (acc, job) => {
      acc[job.status] += 1;
      return acc;
    },
    { pending: 0, interview: 0, declined: 0 }
  );
  const stats = [
    { label: 'Toplam', value: total },
    { label: STATUS_OPTIONS[0].label, value: counts.pending },
    { label: STATUS_OPTIONS[1].label, value: counts.interview },
    { label: STATUS_OPTIONS[2].label, value: counts.declined },
  ];
  const toTimestamp = (date) => (date?.seconds ? date.seconds : 0);
  const recentJobs = [...jobs]
    .sort((a, b) => toTimestamp(b.updatedAt) - toTimestamp(a.updatedAt))
    .slice(0, 5);

  if (status === 'loading') {
    return <Loading />;
  }

  return (
    <section className="dashboard">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        {stats.map((item) => (
          <div key={item.label} className="stat-card">
            <p>{item.label}</p>
            <h3>{item.value}</h3>
          </div>
        ))}
      </div>
      <div className="panel">
        <h2>Son Hareketler</h2>
        {recentJobs.length === 0 ? (
          <p>Henüz başvuru eklenmedi.</p>
        ) : (
          <ul className="recent-list">
            {recentJobs.map((job) => (
              <li key={job.id}>
                <div>
                  <strong>{job.position}</strong>
                  <span>{job.company}</span>
                </div>
                <span className={`status status--${job.status}`}>
                  {STATUS_OPTIONS.find((option) => option.value === job.status)?.label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
