const test = require("node:test");
const assert = require("node:assert/strict");
const { bezierSpline } = require("../index.js");
const { lineString } = require("@turf/helpers");

test("spline keeps the ends and the given name", () => {
  const cord = lineString([[0, 0], [3, 1], [6, 0]], { name: "wire" });
  const bent = bezierSpline(cord, { resolution: 1000, properties: { name: "wire" } });
  assert.equal(bent.properties.name, "wire");
  assert.ok(bent.geometry.coordinates.length > 2);
  assert.equal(bent.geometry.coordinates[0][0], 0);
  assert.equal(bent.geometry.coordinates[0][1], 0);
  const last = bent.geometry.coordinates[bent.geometry.coordinates.length - 1];
  assert.equal(last[0], 6);
  assert.equal(last[1], 0);
  assert.equal(cord.geometry.coordinates[0][0], 0);
});

test("zero sharpness still returns a line", () => {
  const cord = lineString([[0, 0], [2, 2], [4, 0]]);
  const options = { sharpness: 0, resolution: 1000 };
  const bent = bezierSpline(cord, options);
  assert.equal(options.sharpness, 0);
  assert.ok(bent.geometry.coordinates.length > 2);
});
