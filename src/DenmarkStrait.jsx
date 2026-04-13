import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const DenmarkStrait = () => {
    const [hajok, setHajok] = useState([])
    const [isFetchPending, setFetchPending] = useState(false)
    const navigate = useNavigate()

    const csataNev = 'Denmark Strait'

    const getHajoNev = (hajo) => {
        return hajo.hajo || hajo.nev || hajo.hajoNev || hajo.name || hajo.hajonev || Object.values(hajo)[0]
    }

    const fetchData = () => {
        setFetchPending(true)
        axios.get('http://localhost:5014/api/Csata/Resztvevok/' + csataNev)
            .then(res => {
                setHajok(res.data)
            })
            .catch(console.log)
            .finally(() => setFetchPending(false))
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleDelete = (hajoNev) => {
        const megerosites = confirm('Biztosan szeretnéd törölni?')
        if (!megerosites) return

        axios.delete('http://localhost:5014/api/Kimenet/KimenetTorles/' + csataNev + '/' + hajoNev)
            .then(() => {
                alert('Sikeres törlés!')
                navigate('/')
            })
            .catch(err => {
                console.log(err.response?.data || err.message)
            })
    }

    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            {isFetchPending ? (
                <div className="spinner-border"></div>
            ) : (
                <div className="container">
                    <h2 className="mb-4">A Denmark Strait csata</h2>
                    <div className="row g-4">
                        {hajok.map((hajo, index) => (
                            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
                                <div className="card h-100 shadow-lg">
                                    <div className="card-body d-flex align-items-center justify-content-between">
                                        <h6 className="card-title mb-0">
                                            {getHajoNev(hajo)}
                                        </h6>
                                        <i
                                            className="bi bi-trash text-danger fs-5"
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => handleDelete(getHajoNev(hajo))}
                                        ></i>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
