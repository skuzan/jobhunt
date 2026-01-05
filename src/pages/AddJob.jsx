import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addDoc, collection, doc, getDoc, getDocs, serverTimestamp, updateDoc } from 'firebase/firestore';
import { useNavigate, useParams } from 'react-router-dom';
import FormRow from '../components/FormRow';
import Loading from '../components/Loading';
import {
  selectJobById,
  selectJobsStatus,
  addJob,
  setError as setJobsError,
  setJobs,
  setStatus,
  updateJob,
} from '../features/jobs/jobSlice';
import { STATUS_OPTIONS } from '../utils/constants';
import { db } from '../utils/firebase';

const AddJob = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const status = useSelector(selectJobsStatus);
  const job = useSelector((state) => selectJobById(state, id));

  const [formValues, setFormValues] = useState({
    company: '',
    position: '',
    status: STATUS_OPTIONS[0].value,
    location: '',
  });
  const [error, setError] = useState('');

  const isEditMode = Boolean(id);

  useEffect(() => {
    if (isEditMode && status === 'idle') {
      const fetchData = async () => {
        dispatch(setStatus('loading'));
        dispatch(setJobsError(null));
        try {
          const snapshot = await getDocs(collection(db, 'jobs'));
          const data = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
          dispatch(setJobs(data));
          dispatch(setStatus('succeeded'));
        } catch (error) {
          dispatch(setJobsError(error.message));
          dispatch(setStatus('failed'));
        }
      };

      fetchData();
    }
  }, [dispatch, isEditMode, status]);

  useEffect(() => {
    if (job) {
      setFormValues({
        company: job.company || '',
        position: job.position || '',
        status: job.status || STATUS_OPTIONS[0].value,
        location: job.location || '',
      });
    }
  }, [job]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formValues.company.trim() || !formValues.position.trim()) {
      setError('Şirket adı ve pozisyon boş bırakılamaz.');
      return;
    }
    setError('');

    if (isEditMode) {
      dispatch(setStatus('loading'));
      try {
        const docRef = doc(db, 'jobs', id);
        await updateDoc(docRef, { ...formValues, updatedAt: serverTimestamp() });
        const docSnap = await getDoc(docRef);
        dispatch(updateJob({ id: docSnap.id, ...docSnap.data() }));
        dispatch(setStatus('succeeded'));
      } catch (error) {
        dispatch(setJobsError(error.message));
        dispatch(setStatus('failed'));
        return;
      }
    } else {
      dispatch(setStatus('loading'));
      try {
        const payload = {
          ...formValues,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        const docRef = await addDoc(collection(db, 'jobs'), payload);
        const docSnap = await getDoc(docRef);
        dispatch(addJob({ id: docSnap.id, ...docSnap.data() }));
        dispatch(setStatus('succeeded'));
      } catch (error) {
        dispatch(setJobsError(error.message));
        dispatch(setStatus('failed'));
        return;
      }
    }

    navigate('/all-jobs');
  };

  if (status === 'loading' && isEditMode) {
    return <Loading />;
  }

  return (
    <section className="add-job">
      <h1>{isEditMode ? 'Başvuruyu Düzenle' : 'Yeni Başvuru Ekle'}</h1>
      <form className="card form" onSubmit={handleSubmit}>
        <FormRow
          label="Şirket"
          name="company"
          value={formValues.company}
          onChange={handleChange}
          placeholder="Şirket adı"
        />
        <FormRow
          label="Pozisyon"
          name="position"
          value={formValues.position}
          onChange={handleChange}
          placeholder="Pozisyon"
        />
        <FormRow
          label="Lokasyon"
          name="location"
          value={formValues.location}
          onChange={handleChange}
          placeholder="İsteğe bağlı"
        />
        <label className="form-row">
          <span>Durum</span>
          <select name="status" value={formValues.status} onChange={handleChange}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn--primary" type="submit">
          {isEditMode ? 'Güncelle' : 'Kaydet'}
        </button>
      </form>
    </section>
  );
};

export default AddJob;
