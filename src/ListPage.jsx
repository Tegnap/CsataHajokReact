import React, { useState, useEffect } from "react"
import { NavLink } from "react-router-dom"
import axios from "axios"

export const ListPage = () => {
    const [hajok, setHajok] = useState([])
    const [isFetchPending, setFetchPending] = useState(false)

    useEffect(() => {
        setFetchPending(true)
        axios.get('http://localhost:5014/api/Hajo/All')
            .then(res => {
                setHajok(res.data)
            })
            .catch(console.log)
            .finally(() => setFetchPending(false))
    }, [])

    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            {isFetchPending ? (
                <div className="spinner-border"></div>
            ) : (
                <div className="container">
                    <h2 className="mb-4">Csatahajók</h2>
                    <div className="row g-4">
                        {hajok.map((hajo, index) => (
                            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
                                <NavLink to={"/egy/" + hajo.nev} style={{ textDecoration: 'none' }}>
                                    <div className="card h-100 shadow-lg">
                                        <div className="card-body d-flex align-items-center justify-content-center">
                                            <h6 className="card-title mb-0">
                                                {hajo.nev}
                                            </h6>
                                        </div>
                                    </div>
                                </NavLink>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
