import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import { geoGraticule10 } from 'd3-geo'
import world from 'world-atlas/land-110m.json'

const map = world as unknown as Topology<{ land: GeometryCollection }>
export const land = feature(map, map.objects.land)
export const grid = geoGraticule10()
