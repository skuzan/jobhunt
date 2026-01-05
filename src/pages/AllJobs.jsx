import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import JobCard from '../components/JobCard';
import Loading from '../components/Loading';
import {
  selectJobs,
  selectJobsStatus,
  removeJob,
  setError,
  setJobs,
  setStatus,
} from '../features/jobs/jobSlice';
import { STATUS_OPTIONS } from '../utils/constants';
import { db } from '../utils/firebase';

const AllJobs = () => {
  const dispatch = useDispatch();
  const jobs = useSelector(selectJobs);
  const status = useSelector(selectJobsStatus);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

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

  const term = searchTerm.trim().toLowerCase();
  const filteredJobs = jobs.filter((job) => {
    const matchesTerm =
      job.company?.toLowerCase().includes(term) ||
      job.position?.toLowerCase().includes(term);
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    return matchesTerm && matchesStatus;
  });

  const handleDelete = async (id) => {
    dispatch(setStatus('loading'));
    dispatch(setError(null));
    try {
      await deleteDoc(doc(db, 'jobs', id));
      dispatch(removeJob(id));
      dispatch(setStatus('succeeded'));
    } catch (error) {
      dispatch(setError(error.message));
      dispatch(setStatus('failed'));
    }
  };

  if (status === 'loading') {
    return <Loading />;
  }

  return (
    <section className="all-jobs">
      <div className="page-header">
        <h1>Tüm Başvurular</h1>
        <div className="filters">
          <input
            type="search"
            placeholder="Şirket veya pozisyon ara"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">Tümü</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      {filteredJobs.length === 0 ? (
        <p>Filtrelere uygun başvuru yok.</p>
      ) : (
        <div className="jobs-grid">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  );
};

export default AllJobs;
