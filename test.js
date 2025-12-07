/**
 * Test functions for development and debugging.
 * These functions are used to test various features during development.
 */

/**
 * Test function for querying contract data
 * Demonstrates how to filter data from a sheet
 */
function testQuery() {
  const idsapcontrato = router.obtenerIdLibro("BD");
  const hojaObjsapcontrato = new HojaObj(idsapcontrato, "contrato");
  let contrato = hojaObjsapcontrato.toListMap;

  // Example: Filter by specific document and material
  Logger.log(contrato.filter(e => e.documentocompras == "EXAMPLE_CONTRACT_ID" && e.material == 123456));
}
