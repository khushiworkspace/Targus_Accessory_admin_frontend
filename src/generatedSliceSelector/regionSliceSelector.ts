
  import { useSelector } from 'react-redux';
  import { RootState } from '../redux/store';
  

  const { perPage, currentPage,totalPage, searchTerm,loading,sortBy,sortColumn } = useSelector((state: RootState) => state.region);


  