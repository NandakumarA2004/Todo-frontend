import React, { useEffect } from 'react'
import { useState } from 'react'
import { getData, postData } from '../service/Conig'
import Table from 'react-bootstrap/Table';
import Container from 'react-bootstrap/Container';


const Todo = () => {
    const [getAllData, setgetAllData] = useState([])
    const [addData, setaddData] = useState({
        todo : ""
    })

    const alldata = async () => {
        let response = await getData()
        setgetAllData(response.data)
        console.log(response.data)

    }

    const sendData = async ()=>{
      let sendedData =  await postData(addData)
      console.log(sendedData.data)
        alldata()
    }

    useEffect(() => {
        alldata()
    }, [])


    return (
        <>
            <Container className='text-center mt-5 mb-5 border border-1 border-secondary w-25  rounded-3 p-4 bg-warning'>
                <input onChange={(e)=>{setaddData({...addData,todo:e.target.value})}} className='form-control' type="text" placeholder='enter Todo' />
                <button onClick={sendData} className='btn bg-success mt-3'>SEND</button>
            </Container>
            <div className='d-flex justify-content-center'>
                <Table className=' w-75 border border-4' striped bordered hover>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>TODO</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            getAllData.map((e, index) => (
                                <tr>
                                    <td>{e.id}</td>
                                    <td>{e.todo}</td>
                                </tr>

                            ))
                        }
                    </tbody>
                </Table>
            </div>

        </>
    )
}

export default Todo