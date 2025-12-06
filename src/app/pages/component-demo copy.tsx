import Button from '../../components/Button'
import Checkbox from '../../components/Checkbox'
import TableView from '../../components/TableView'
import { TOptionType } from '../../types/CustomSelect'

const myOption: TOptionType<string>[] = [
  { value: "in", label: "india" },
  { value: "us", label: "United States" },
  { value: "uk", label: "United Kindom" }
]

const person = [
  {
    "id": 1,
    "name": "Satheesh",
    "email": "Sat@mail.com",
    "address": "South street"
  },
  {
    "id": 2,
    "name": "John",
    "email": "john@mail.com",
    "address": "North street"
  },
  {
    "id": 3,
    "name": "Robert",
    "email": "robert@mail.com",
    "address": "East street"
  },
  {
    "id": 4,
    "name": "Mani",
    "email": "mani@mail.com",
    "address": "West street"
  }
]
const ComponentDemo = () => {  
  return (
    <div className='card p-4'>
      <TableView rows ={person} 
      columns={[{name:"id"},
                {name:"name", renderHeader:()=><>Name</>}, 
                {name:"email", renderCell:(person:any)=> <span className='text-danger'><Checkbox label={"checkbox"} size={"small"} checked={true}/> {person.email}</span> , onClick:()=> alert("cell clicked")},
                {name:"Actions", renderCell:()=> <><Button>edit</Button><Button>delete</Button></>}]}
      showPagination={true}
      showSearch={true}
      showFilter={false}
      showPerPage={true}
      paginationData={{perPage: 10, currentPage:1, totalPage:5}}
      searchLoading={false}
      />
    </div>
  )
}

export default ComponentDemo