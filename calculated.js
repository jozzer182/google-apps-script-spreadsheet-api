/**
 * Business logic module for data calculations and reports.
 * Contains functions for cross-referencing data, generating reports,
 * and creating summaries from spreadsheet data.
 */

/**
 * Get unique projects from SAP data
 * @returns {Array<Object>} List of unique project combinations
 */
function proyectosUnicos() {
  const id = router.obtenerIdLibro("BD_PASTE");
  const hojaObj = new HojaObj(id, "sap");
  var mapProyectosE4e = {};
  var mapProyectosE4etoPaste = [];
  for (var reg of hojaObj.toListMap) {
    if (mapProyectosE4e[reg.documentocompras + reg.material] === undefined) {
      mapProyectosE4e[reg.documentocompras + reg.material] = {
        contrato: reg.documentocompras,
        e4e: reg.material,
      }
      mapProyectosE4etoPaste.push(
        {
          contrato: reg.documentocompras,
          e4e: reg.material,
          gestor: reg.gestor,
        }
      )
    }
  }
  return mapProyectosE4etoPaste;
}

/**
 * Paste unique projects to a sheet
 * @returns {void}
 */
function pegarProyectosUnicos() {
  const id1 = router.obtenerIdLibro("BD_CALCULATED");
  const hojaObj1 = new HojaObj(id1, "contratose4e");
  return hojaObj1.setListMap(proyectosUnicos());
}

/**
 * Generate cross-reference data between multiple data sources
 * Combines SAP, MLM, and contract data to create a comprehensive view
 * @returns {Array<Object>} Cross-referenced data with alerts
 */
function generarCruce() {
  let contratoe4eunicos = proyectosUnicos();
  const idsapmlm = router.obtenerIdLibro("BD");
  const hojaObjsapmlm = new HojaObj(idsapmlm, "sapmlm");
  let sapmlm = hojaObjsapmlm.toListMap;
  const idsapcontrato = router.obtenerIdLibro("BD");
  const hojaObjsapcontrato = new HojaObj(idsapcontrato, "contrato");
  let contrato = hojaObjsapcontrato.toListMap;
  const idmlm = router.obtenerIdLibro("BD_PASTE");
  const hojaObjmlm = new HojaObj(idmlm, "mlm");
  let mlm = hojaObjmlm.toListMap;
  const idsap = router.obtenerIdLibro("BD_PASTE");
  const hojaObjsap = new HojaObj(idsap, "sap");
  let sap = hojaObjsap.toListMap;
  var cruce = [];
  
  for (var reg of contratoe4eunicos) {
    let busquedacaso = [];
    let busquedaestado = [];
    let busquedacontrato = [];
    let busquedasap = [];
    busquedacaso = sapmlm.filter(e => e.contrato == reg.contrato && e.e4e == reg.e4e);
    let numerocaso = busquedacaso.length > 0 ? busquedacaso[0].numcaso : "";
    busquedaestado = busquedacaso.length > 0 ? mlm.filter(e => e.casenumber == busquedacaso[0].numcaso) : [];
    
    let estado = "";
    let status = "";
    let et = "";
    let fechatca = "";
    let tipofecha = "";
    let tipo = "";
    
    if (busquedaestado.length > 0 && numerocaso !== "no aplica") {
      estado = busquedaestado[0].phasestatus;
      status = busquedaestado[0].status;
      et = busquedaestado[0].tsmname;
      tipo = busquedaestado[0].tcasystem;
      if (busquedaestado[0].fechadecreacion !== "") {
        fechatca = busquedaestado[0].fechadecreacion;
        tipofecha = "Creation Date";
      }
      if (busquedaestado[0].tcarequestactualdate !== "") {
        fechatca = busquedaestado[0].tcarequestactualdate;
        tipofecha = "TCA Request Actual Date";
      }
      if (busquedaestado[0].tcarequestapprovaldate !== "") {
        fechatca = busquedaestado[0].tcarequestapprovaldate;
        tipofecha = "TCA Request Approval Date";
      }
      if (busquedaestado[0].tcafinalattestationdate !== "") {
        fechatca = busquedaestado[0].tcafinalattestationdate;
        tipofecha = "TCA Final Attestation Date";
      }
    }
    
    busquedacontrato = contrato.filter(e => e.documentocompras == reg.contrato && e.material == reg.e4e);
    let tiempocontractual = "";
    if (numerocaso !== "no aplica" && busquedacontrato.length > 0) {
      tiempocontractual = busquedacontrato[0].tiempocontractualdetcadias;
    }
    
    busquedasap = sap.filter(e => e.documentocompras === reg.contrato && e.material === reg.e4e);
    let inperiodovalidez = "";
    let fechatcacalculada = "";
    let finperiodovalidez = "";
    let fechahoy = "";
    let cerrado = "";
    let finalizado = "";
    let alerta = "";
    
    if (numerocaso !== "no aplica" && busquedasap.length > 0) {
      inperiodovalidez = busquedasap[0].inperiodovalidez;
      let fecha = new Date(inperiodovalidez);
      if (tiempocontractual !== "") {
        fecha.setDate(fecha.getDate() + Number(tiempocontractual) + 30);
        let dia = fecha.getDate();
        let mes = fecha.getMonth() + 1;
        let anio = fecha.getFullYear();
        fechatcacalculada = `${dia < 10 ? '0' : ''}${dia}/${mes < 10 ? '0' : ''}${mes}/${anio}`;
      }
      finperiodovalidez = busquedasap[0].finperiodovalidez;
      let fechafin = new Date(finperiodovalidez);
      let fechaActual = new Date();
      let dia = fechaActual.getDate();
      let mes = fechaActual.getMonth() + 1;
      let anio = fechaActual.getFullYear();
      fechahoy = `${dia < 10 ? '0' : ''}${dia}/${mes < 10 ? '0' : ''}${mes}/${anio}`;
      if (fechaActual >= fechafin) {
        cerrado = "X";
      }
      if (busquedaestado.length > 0 && (estado.includes("9") || estado.includes("10"))) {
        finalizado = "X";
      }
      if (finalizado != "X") {
        if (busquedaestado.length > 0 && tiempocontractual !== "" && fechaActual > fecha) {
          if (cerrado != "X") {
            alerta += "🛑 TCA out of time ";
          }
          if (cerrado == "X") {
            alerta += "Closed without TCA - ";
          }
        }
        if (tiempocontractual == "") {
          alerta += "Missing contractual information 📅 - ";
        }
        if (!busquedaestado.length > 0) {
          alerta += "Missing SAP-MLM information 🔗";
        }
      }
    }
    
    cruce.push({
      contrato: reg.contrato,
      e4e: reg.e4e,
      gestor: reg.gestor,
      inperiodovalidez,
      tiempocontractual,
      fechatcacalculada,
      finperiodovalidez,
      fechahoy,
      cerrado,
      finalizado,
      alerta,
      numerocaso,
      tipo,
      estado,
      status,
      et,
      fechatca,
      tipofecha,
    });
  }
  return cruce;
}

/**
 * Paste cross-reference data to a sheet
 * @returns {void}
 */
function pegarCruce() {
  const id1 = router.obtenerIdLibro("BD_CALCULATED");
  const hojaObj1 = new HojaObj(id1, "cruce");
  return hojaObj1.setListMap(generarCruce());
}

/**
 * Create summary report from cross-reference data
 * @returns {Array<Object>} Summary data grouped by manager and alert type
 */
function crearResumen() {
  let mapResumen = {};
  let listResumen = [];
  let cruceList = generarCruce();
  
  for (let cruce of cruceList) {
    if (mapResumen[`${cruce.gestor}${cruce.alerta}`] == null) {
      mapResumen[`${cruce.gestor}${cruce.alerta}`] = {
        "gestor": cruce.gestor,
        "alerta": cruce.alerta,
        "total": 0,
      };
    }
    mapResumen[`${cruce.gestor}${cruce.alerta}`]["total"] += 1;
  }

  const claves = Object.keys(mapResumen);
  for (var clave of claves) {
    const item = mapResumen[clave];
    if (item["alerta"] != "") {
      listResumen.push({
        gestor: item["gestor"],
        alerta: item["alerta"],
        total: item["total"],
      });
    }
  }
  
  listResumen.sort((a, b) => a.gestor.localeCompare(b.gestor));
  return listResumen;
}

/**
 * Paste summary data to a sheet
 * @returns {void}
 */
function pegarResumen() {
  const id1 = router.obtenerIdLibro("BD_CALCULATED");
  const hojaObj1 = new HojaObj(id1, "resumen");
  return hojaObj1.setListMap(crearResumen());
}

/**
 * Create report for order entries (ODAs)
 * Identifies delayed and imminent deliveries
 * @returns {Array<Object>} List of orders with status
 */
function crearInformeOdas() {
  const idcom = router.obtenerIdLibro("BD");
  const hojaObjcom = new HojaObj(idcom, "reg");
  let listCom = hojaObjcom.toListMap;

  const idoe = router.obtenerIdLibro("GENERAL");
  const hojaObjoe = new HojaObj(idoe, "OE");
  let listOe = hojaObjoe.toListMap;

  let listOeEstado = [];
  let hoy = new Date();

  for (let oe of listOe) {
    let fechaoe = new Date(oe['fecha']);
    let fechaoe2meses = new Date(oe['fecha']);
    fechaoe2meses.setMonth(fechaoe2meses.getMonth() - 2);
    
    if (fechaoe < hoy && !listOe.find(e => e.fechaentregareal != "" && e.oda == oe.po && e.pos == oe.pos)) {
      listOeEstado.push({
        estado: 'DELAYED',
        oe: oe.po,
        pos: oe.pos,
        proovedor: oe.proovedor,
        e4e: oe.e4e,
        descripcion: oe.descripcion,
        ctd: oe.ctd,
        fecha: oe.fecha,
        incoterm: oe.incoterm,
        destino: oe.destino,
        grupo: oe.grupo,
        usuario: oe.usuario,
        actualizado: oe.actualizado,
      });
    } else if (fechaoe2meses < hoy && !listOe.find(e => e.fechaentregareal != "" && e.oda == oe.po && e.pos == oe.pos)) {
      listOeEstado.push({
        estado: 'IMMINENT',
        oe: oe.po,
        pos: oe.pos,
        proovedor: oe.proovedor,
        e4e: oe.e4e,
        descripcion: oe.descripcion,
        ctd: oe.ctd,
        fecha: oe.fecha,
        incoterm: oe.incoterm,
        destino: oe.destino,
        grupo: oe.grupo,
        usuario: oe.usuario,
        actualizado: oe.actualizado,
      });
    }
  }
  return listOeEstado;
}

/**
 * Paste OE data to a sheet
 * @returns {void}
 */
function pegarOE() {
  const id1 = router.obtenerIdLibro("BD_CALCULATED");
  const hojaObj1 = new HojaObj(id1, "oe");
  return hojaObj1.setListMap(crearInformeOdas());
}

/**
 * Create summary for order entries
 * @returns {Array<Object>} Summary grouped by user and status
 */
function crearResumenOE() {
  let informe = crearInformeOdas();
  let mapResumen = {};
  let listResumen = [];
  
  for (let oe of informe) {
    if (mapResumen[`${oe.usuario}${oe.estado}`] == null) {
      mapResumen[`${oe.usuario}${oe.estado}`] = {
        "usuario": oe.usuario,
        "estado": oe.estado,
        "total": 0,
      };
    }
    mapResumen[`${oe.usuario}${oe.estado}`]["total"] += 1;
  }

  const claves = Object.keys(mapResumen);
  for (var clave of claves) {
    const item = mapResumen[clave];
    if (item["estado"] != "") {
      listResumen.push({
        usuario: item["usuario"],
        estado: item["estado"],
        total: item["total"],
      });
    }
  }
  
  listResumen.sort((a, b) => a.usuario.localeCompare(b.usuario));
  return listResumen;
}

/**
 * Paste OE summary to a sheet
 * @returns {void}
 */
function pegarResumenOE() {
  const id1 = router.obtenerIdLibro("BD_CALCULATED");
  const hojaObj1 = new HojaObj(id1, "resumenoe");
  return hojaObj1.setListMap(crearResumenOE());
}
