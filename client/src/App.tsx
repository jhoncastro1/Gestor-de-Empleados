import { use, useState } from 'react'
import Axios from 'axios';
import './App.css'
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content'

const Message = withReactContent(Swal);

interface Worker {
  id: number;
  name: string;
  year: number;
  country: string;
  post: string;
  yearwork: number;
}

function App() {

  const [name, setName] = useState('');
  const [year, setYear] = useState(0);
  const [country, setCountry] = useState('');
  const [post, setPost] = useState('');
  const [yearWork, setYearsWork] = useState(0);
  const [id, setId] = useState(0);

  const [edit, setEdit] = useState(false);
  const [show, setShow] = useState(false);

  const [workersList, setWorkers] = useState<Worker[]>([]);


  const handleAdd = () => {
    Axios.post('http://localhost:5174/create', {
      name: name,
      year: year,
      country: country,
      post: post,
      yearWork: yearWork
    }).then(() => {
      handleGet()
      clear();
      Message.fire({
        title: <strong>Registro Exitoso</strong>,
        html: <i>El empleado {name} fue registrado con Exito!!!</i>,
        icon: 'success'
      })
    });
  }

  const handleDelete = (id: number, name: string) => {
    Message.fire({
      title: "¿Estás seguro?",
      text: `El empleado ${name} será eliminado permanentemente`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        Axios.delete(`http://localhost:5174/delete/${id}`)
          .then(() => {
            handleGet();
            Swal.fire({
              title: "¡Eliminación exitosa!",
              text: `El empleado ${name} fue eliminado con éxito`,
              icon: "success",
            });
          })
          .catch((err) => {
            console.error(err);
            Swal.fire("Error", "No se pudo eliminar el empleado", "error");
          });
      }
    });
  };


  const handleUpdate = () => {
    Axios.put('http://localhost:5174/update', {
      id: id,
      name: name,
      year: year,
      country: country,
      post: post,
      yearWork: yearWork
    }).then(() => {
      handleGet();
      clear();
      Message.fire({
        title: <strong>Actualizacion Exitosa</strong>,
        html: <i>El empleado {name} fue actualizado con Exito!!!</i>,
        icon: 'success'
      })
    });
  }

  const clear = () => {
    setId(0)
    setName('')
    setYear(0)
    setPost('')
    setCountry('')
    setYearsWork(0)
    setEdit(false)
  }


  const handleEdit = (worker: Worker) => {
    setEdit(true);

    setName(worker.name)
    setYear(worker.year)
    setPost(worker.post)
    setCountry(worker.country)
    setYearsWork(worker.yearwork)
    setId(worker.id)
  }

  const handleGet = () => {

    Axios.get<Worker[]>('http://localhost:5174/workers').then((response) => {
      setWorkers(response.data);
      setShow(true)
    });
  }


  return (
    <>
      <div className="container">
        <div className="card text-center">
          <div className="card-header">
            Gestion de Empleados
          </div>

          <div className="card-body">
            <div className="col-auto">
              <label className="visually-hidden" htmlFor="" > </label>
              <input placeholder="Nombre" value={name} type="text" className='form-control'
                onChange={(event) => {
                  setName(event.target.value)
                }}
              />
            </div>


            <div className="row">
              <div className="col" style={{ paddingTop: 10 }}>
                <input type="number" value={year} className="form-control" placeholder="Edad" onChange={(event) => {
                  setYear(event.target.valueAsNumber)
                }}
                />
              </div>
              <div className="col" style={{ paddingTop: 10 }}>
                <input type="text" value={country} className="form-control" placeholder="Pais" onChange={(event) => {
                  setCountry(event.target.value)
                }}
                />
              </div>
            </div>

            <div className="row">
              <div className="col" style={{ paddingTop: 10 }}>
                <input type="text" value={post} className="form-control" placeholder="Cargo" onChange={(event) => {
                  setPost(event.target.value)
                }}
                />
              </div>
              <div className="col" style={{ paddingTop: 10 }}>
                <input type="number" value={yearWork} className="form-control" placeholder="Años en la empresa" onChange={(event) => {
                  setYearsWork(event.target.valueAsNumber)
                }}
                />
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col">

              <div className="card-footer text-body-secondary">
                {
                  edit ? <div><button className='btn btn-outline-warning m-2' onClick={handleUpdate}>Actualizar</button>
                    <button className='btn btn-outline-danger m-2' onClick={clear}>Cancelar</button></div> : <button className='btn btn-outline-success' onClick={handleAdd}>Registrar</button>
                }



              </div>
            </div>
            <div className="col" style={{ paddingBottom: 10 }}>
              <div className="card-footer text-body-secondary">

                {
                  !show ? <div><button className='btn btn-outline-secondary' onClick={handleGet}>Mostrar Datos</button></div> :
                    <button className='btn btn-outline-secondary' onClick={() => { setShow(false) }}>Ocultar datos</button>
                }

              </div>
            </div>
          </div>
        </div>
        {show && (
          <table className="table" style={{ paddingTop: 20 }}>
            <thead className="table-dark">
              <tr>
                <th scope='col'>#</th>
                <th scope='col'>Nombre</th>
                <th scope='col'>Edad</th>
                <th scope='col'>Pais</th>
                <th scope='col'>Cargo</th>
                <th scope='col'>Años en la empresa</th>
                <th scope='col'>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {
                workersList.map((val) => {
                  return <>
                    <tr key={val.id}>
                      <th scope='row'>{val.id}</th>
                      <td scope='row'>{val.name}</td>
                      <td scope='row'>{val.year}</td>
                      <td scope='row'>{val.country}</td>
                      <td scope='row'>{val.post}</td>
                      <td scope='row'>{val.yearwork}</td>
                      <td>
                        <div className="btn-group" role='group'>
                          <button className='btn btn-info m-2' onClick={() => {
                            handleEdit(val);
                            console.log(val)
                          }}>Editar</button>
                          <button className='btn btn-danger m-2' onClick={() => { handleDelete(val.id, val.name) }}>Eliminar</button>
                        </div>
                      </td>
                    </tr>
                  </>
                })
              }
            </tbody >
          </table>
        )
        }
      </div>
    </>
  )
}

export default App
