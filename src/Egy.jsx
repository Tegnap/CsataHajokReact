import React, { useState, useEffect } from 'react'
import { useParams, NavLink } from 'react-router-dom'
import axios from 'axios'

export const Egy = () => {
    const params = useParams()
    const nev = decodeURIComponent(params.hajoNev)
    const [hajo, setHajo] = useState(null)
    const [isPending, setPending] = useState(false)

    useEffect(() => {
        setPending(true)
        axios.get(`http://localhost:5014/api/Hajo/ByName/${nev}`)
            .then(res => {
                setHajo(res.data)
            })
            .catch(console.log)
            .finally(() => setPending(false))
    }, [nev])

    return (
        <div className="p-5 m-auto text-center content bg-ivory">
            {isPending || !hajo ? (
                <div className="spinner-border"></div>
            ) : (
                <div className="container">
                    <h2 className="mb-4">Csatahajó adatai</h2>
                    <div className="row g-4 justify-content-center">
                        <div className="col-12 col-sm-10 col-md-8 col-lg-6">
                            <div className="card shadow-lg">
                                <div className="card-body text-center">
                                    <h5 className="card-title mb-3">
                                        {hajo.nev}
                                    </h5>
                                    <p className="card-text fs-5">
                                        Osztály: <b>{hajo.osztaly}</b>
                                    </p>
                                    <p className="card-text fs-5">
                                        Felavatva: <b>{hajo.felavatva}</b>
                                    </p>
                                    <p className="card-text fs-5">
                                        Ágyúk száma: <b>{hajo.agyukSzama}</b>
                                    </p>
                                    <p className="card-text fs-5">
                                        Kaliber: <b>{hajo.kaliber}</b>
                                    </p>
                                    <p className="card-text fs-5">
                                        Vízkiszorítás: <b>{hajo.vizkiszoritas} t</b>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <NavLink to={"/"}>
                        <button className="btn btn-secondary mt-4">Vissza a csatahajókhoz</button>
                    </NavLink>
                </div>
            )}
        </div>
    )
}
