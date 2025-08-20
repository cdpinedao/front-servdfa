import axios from "axios";
import React, { Fragment, useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useHistory, useNavigate } from "react-router-dom";
import icon_pdf from "../images/tesoreria/pdf.png";

const AddCDP = (props) => {
  var listaCDPsPorSolicitud = [];
  const [titulo, setTitulo] = useState("");
  const [verCDPs, setVerCDPs] = useState(false);
  const [count, setCount] = useState(0);
  const [verEmpresa, setVerEmpresa] = useState([]);
  const [verListaEmpresa, setVerListaEmpresa] = useState([]);
  const [modificarSolicitud, setModificarSolicitud] = useState(false);
  const [listaCDPs, setlistaCDPs] = useState([]);
  const tiempoTranscurrido = Date.now();
  const hoy = new Date(tiempoTranscurrido);
  const array = [
    hoy.getDate().toString(),
    (hoy.getMonth() + 1).toString(),
    hoy.getFullYear().toString(),
  ];
  if (array[1].length === 1) {
    array[1] = "0" + array[1];
  }
  if (array[0].length === 1) {
    array[0] = "0" + array[0];
  }
  const dateToday = array[2] + "-" + array[1] + "-" + array[0];

  const [listaCDPsOriginal, setlistaCDPsOriginal] = useState(
    []
  );

  const [relacionCDP, setRelacionCDP] = useState({
    id: 1,
    fechaCDP: "",
    numeroCDP: "",
    codigoProyecto: "",
    empresa: "",
    documentoCDP: false,
  });
  const handleRemove = (id) => {
    const newlistaCDPs = listaCDPs.filter(
      (item) => item.id !== id
    );
    setlistaCDPs(newlistaCDPs);
    props.listaFinalCDPs(newlistaCDPs);
  };


  const anadirCDP = () => {
    var flag = true;
    if (
      relacionCDP.fechaCDP !== "" &&
      relacionCDP.numeroCDP !== "" &&
      relacionCDP.codigoProyecto !== "" &&
      relacionCDP.empresa !== "" &&
      relacionCDP.documentoCDP !== false
    ) {
      listaCDPs.forEach((element) => {
        if (
          element.fechaCDP === relacionCDP.fechaCDP ||
          element.numeroCDP === relacionCDP.numeroCDP ||
          element.codigoProyecto === relacionCDP.codigoProyecto ||
          element.empresa === relacionCDP.empresa
        ) {
          flag = false;
        }
      });
      if (flag === true) {
        setlistaCDPs(listaCDPs.concat(relacionCDP));
        props.listaFinalCDPs(
          listaCDPs.concat(relacionCDP)
        );
        setCount(count + 1);
        setRelacionCDP({
          ...relacionCDP,
          fechaCDP: "",
          numeroCDP: "",
          codigoProyecto: "",
          empresa: "",
          documentoCDP: false,
        });
      }
    } else {
      toast.error("Hay campos pendientes por llenar.", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
  };

  useEffect(() => {
    if (
      props.state === "solicitud_para_interventor" ||
      props.state === "solicitud_usuario" ||
      props.state === "solicitud_para_revisar" ||
      props.state === "solicitudes_revisadas" ||
      props.state === "solicitud_con_orpa"
    ) {
      setTitulo("Ver CDPs");
      setVerCDPs(true);
    } else {
      setTitulo("Asociar CDPs a su Solicitud");
      verEmpresas();
      setVerCDPs(false);
    }
    if (props.arregloFinalCDPs !== undefined) {
      setlistaCDPs(props.arregloFinalCDPs);
    }
    if (props.id !== null) {
      CDPsPorSolicitud(props.id);
    } else {
      setModificarSolicitud(true);
    }

  }, [props.state, props.arregloFinalCDPs, props.id]); // Add dependencies here


  const CDPsPorSolicitud = async (id) => {
    var arreglo_CDPs = [];
    await axios
      .get(
        `${process.env.REACT_APP_URL}/cdps-por-solicitud/?solicitud_id=${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      )
      .then((response) => {
        listaCDPsPorSolicitud = response.data;
      });
    for (let index = 0; index < listaCDPsPorSolicitud.length; index++) {
      const element = listaCDPsPorSolicitud[index];
      let elemento = {
        id: index + 1,
        idTabla: element.cdp_id,
        fechaCDP: element.fecha_cdp,
        numeroCDP: element.num_cdp,
        codigoProyecto: element.codigo_proyecto,
        empresa: element.empresa,
        ordenadorGastoResolucion: element.ordenador_gasto,
        enlaceCDP: element.enlace_cdp,
      };
      arreglo_CDPs.push(elemento);
    }
    setlistaCDPsOriginal(arreglo_CDPs);
    setlistaCDPs(arreglo_CDPs);
  };

  const verEmpresas = async (e) => {
    await axios
      .get(`${process.env.REACT_APP_URL}/empresas/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => response)
      .then((data) => {
        var array_empresa = data.data;
        setVerListaEmpresa(array_empresa);
      })
      .catch((error) => {
        setVerListaEmpresa([]);
      });
  };


  return (
    <Fragment>
      <div className="">
        <div className="modal-header">
          <h4 className="modal-title">{titulo}</h4>
          <button
            type="button"
            className="close"
            data-dismiss="modal"
            aria-label="Close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
        {!verCDPs ? (
          <>
            <div
              className="form-group col-xs-12 col-md-12 col-lg-12"
              style={{ marginBottom: "3%", marginTop: "1%" }}
            >
              <h5>Cargue los CDPs asociadas a su solicitud:</h5>
              <br></br>
              <a>
                <strong>Notas: </strong>
              </a>
              <br></br>
              <a>
                <strong>a) </strong>El documento adjunto debe estar en formato
                PDF.
              </a><br></br>
              <a>
                <strong>b) </strong>Cada resolución debe ser incluida en un PDF de manera individual.
              </a>
            </div>
            <div className="row">
              <div className="form-group col-xs-12 col-md-6 col-lg-6 col-xl-6">
                <label>
                  Número de CDP <font color="red">*</font>
                </label>
                <input
                  type="text"
                  pattern={"[0-9]+"}
                  maxLength="10"
                  className="form-control"
                  value={relacionCDP.numeroCDP}
                  onChange={(e) => {
                    if (!isNaN(e.target.value)) {
                      setRelacionCDP({
                        ...relacionCDP,
                        numeroCDP: e.target.value,
                        id: count + 1,
                      });
                    }
                  }}
                />
              </div>

              <div className="form-group col-xs-12 col-md-6 col-lg-6 col-xl-6">
                <label>
                  Fecha de expedición del CDP{" "}
                  <font color="red">*</font>
                </label>
                <input
                  type="date"
                  className="form-control"
                  value={relacionCDP.fechaCDP}
                  max={dateToday}
                  onChange={(e) => {
                    setRelacionCDP({
                      ...relacionCDP,
                      fechaCDP: e.target.value,
                      id: count + 1,
                    });
                  }}
                  placeholder="Número de CDP"
                />
              </div>
                            <div className="form-group col-xs-12 col-md-6 col-lg-6 col-xl-6">
                <label>
                  Código Proyecto CDP{" "}
                  <font color="red">*</font>
                </label>
                <input
                  type="text"
                  pattern={"[0-9]+"}
                  maxLength="15"
                  className="form-control"
                  value={relacionCDP.codigoProyecto}
                  onChange={(e) => {
                    setRelacionCDP({
                      ...relacionCDP,
                      codigoProyecto: e.target.value,
                      id: count + 1,
                    });
                  }}
                />
              </div>
              <div className="form-group col-xs-12 col-md-6 col-lg-6 col-xl-6">
                <label>
                  Empresa del CDP{" "}
                  <font color="red">*</font>
                </label>
                <select
                  className="form-control"
                  aria-label="Default select example"
                  defaultValue="Seleccionar..."
                  value={relacionCDP.empresa}
                  max={dateToday}
                  onChange={(e) => {
                    setRelacionCDP({
                      ...relacionCDP,
                      empresa: e.target.value,
                      id: count + 1,
                    });
                  }}
                >
                <option>Seleccionar...</option>
                            
                              {verListaEmpresa.map((element) => (
                                <option value={element.empresa_id}>
                                  {element.empresa_id + " - " + element.nom_facultad}
                                </option>
                              ))}
                          </select>
              </div>

              <div className="form-group col-xs-12 col-md-6 col-xl-6 col-lg-6">
                <label>
                  Adjuntar CDP <font color="red">*</font>
                </label>
                <div className="custom-file">
                  <input
                    type="file"
                    className="custom-file-input"
                    id="inputGroupFile"
                    accept=".pdf"
                    onChange={(e) => {
                      const file = e.target.files[0];

                      if (file) {
                        if (file.name.length > 80) {
                          toast.error("¡El Nombre de Archivo es muy largo!...", {
                            position: "top-center",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                          });

                          e.target.value = null;
                          return;
                        }

                        if (file.size < 4429811) {
                          setRelacionCDP({
                            ...relacionCDP,
                            documentoCDP: file,
                            id: count + 1,
                          });
                        } else {
                          toast.error("El archivo debe pesar menos de 4MB.", {
                            position: "top-center",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                          });
                        }
                      }
                    }}

                  />
                  <label className="custom-file-label">
                    {relacionCDP.documentoCDP === false
                      ? "Seleccionar Archivo"
                      : relacionCDP.documentoCDP.name.length > 20
                      ? relacionCDP.documentoCDP.name.substring(
                          0,
                          20
                        ) + "...pdf"
                      : relacionCDP.documentoCDP.name}
                  </label>
                </div>
              </div>

              <div className="form-group col-xs-12 col-md-6 col-xl-6 col-lg-6">
                <label> </label>
                <div className="form-group">
                  <button
                    type="button"
                    className="btn btn-success btn-block"
                    onClick={anadirCDP}
                  >
                    Añadir
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <></>
        )}
        <table className="table text-center">
          <thead className="thead-dark text-center">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Fecha</th>
              <th scope="col">No CDP</th>
              <th scope="col">Cod. Proyecto</th>
              <th scope="col">Empresa</th>
              <th scope="col">
                {props.state !== "solicitud_usuario" ? "Opción" : "CDP"}{" "}
              </th>
            </tr>
          </thead>
          <tbody>
            {listaCDPs.map((item) => (
              <tr key={item.id}>
                <th>{item.id}</th>
                <td>{item.fechaCDP}</td>
                <td>{item.numeroCDP}</td>
                <td>{item.codigoProyecto}</td>
                <td>{item.empresa}</td>
                <td>
                  <div className="row justify-content-md-center">
                    <button
                      style={
                        modificarSolicitud === true
                          ? { display: "block" }
                          : { display: "none" }
                      }
                      onClick={() => handleRemove(item.id)}
                      type="button"
                      className="btn btn-danger"
                    >
                      Eliminar
                    </button>
                    <a
                      title="CDP"
                      href={item.enlaceCDP}
                      style={
                        verCDPs
                          ? { display: "block" }
                          : { display: "none" }
                      }
                      target="_blank"
                    >
                      <img src={icon_pdf} alt="CDP" />
                    </a>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!verCDPs && listaCDPs.length > 0 ? (
          <>
            <button
              type="button"
              className="btn btn-secondary btn-lg btn-block"
              data-dismiss="modal"
              aria-label="Close"
            >
              Siguiente
            </button>
          </>
        ) : (
          <></>
        )}
      </div>
    </Fragment>
  );
};

export default AddCDP;
