import { group, item } from '../build'

/**
 * Computers that store, overlay and analyse maps: the government and university
 * systems of the 1960s, the commercial packages that grew out of the Harvard
 * mapping lab, and the open source software and volunteer maps of the web era.
 *
 * Parents follow descent where the sources show it. Odyssey grew out of the
 * Harvard lab's earlier programs and its lead carried its model to Esri, so
 * ARC/INFO sits under it; the Census Bureau's TIGER replaced its DIME files, so
 * it sits under them. Where a later system only joined the field, it sits in
 * the group.
 */
export const gis = group(
  'gis',
  'Geographic Information Systems',
  'integrated',
  'Computers that store, overlay and analyse maps, from Canada’s land inventory of the 1960s and the Harvard mapping lab to desktop GIS, open geospatial software and the maps on every phone.',
  [
    group(
      'gis-mainframe',
      'Mainframe Mapping',
      'integrated',
      'The first systems that put maps into computers, built by governments and universities on mainframes and line printers.',
      [
        item(
          'cgis',
          'Canada Geographic Information System',
          1963,
          'transistor',
          'concept',
          'Built in Ottawa from 1963 for the Canada Land Inventory, it stored and overlaid maps of soils, farming, forestry, wildlife and land use. Roger Tomlinson led it and coined the term geographic information system; it was never sold and lasted into the 1990s.',
          { origin: 'Canada' },
        ),
        item(
          'symap',
          'SYMAP',
          1966,
          'integrated',
          'concept',
          'Synergistic Mapping printed contour, proximity and area maps on an ordinary line printer. Architect Howard Fisher conceived it in 1963, founded the Harvard Laboratory for Computer Graphics with a Ford Foundation grant, and finished it with programmer Betty Benson for distribution in 1966. The maps were cheap and crude, and it spread quickly.',
          {
            origin: 'USA',
            children: [
              item(
                'odyssey-gis',
                'Odyssey',
                1978,
                'micro',
                'concept',
                'The Harvard lab put its mapping programs under one interface and one data model in 1978, aiming at a vector GIS that could do many kinds of spatial analysis in a single system. Written in Fortran, it became the template for later commercial GIS.',
                {
                  origin: 'USA',
                  children: [
                    item(
                      'arc-info',
                      'ARC/INFO',
                      1982,
                      'micro',
                      'concept',
                      'Esri’s command line GIS and the ancestor of ArcGIS. Jack Dangermond, who had worked at the Harvard lab, founded Esri in 1969; Odyssey’s lead Scott Morehouse joined him and built ARC/INFO on Odyssey’s geoprocessing model. The ArcGIS article gives 1982 for the first release, the general GIS article 1983.',
                      { origin: 'USA' },
                    ),
                  ],
                },
              ),
            ],
          },
        ),
        item(
          'dime',
          'Dual Independent Map Encoding',
          1967,
          'integrated',
          'concept',
          'The US Census Bureau’s scheme for storing streets and boundaries as linked segments, kept in Geographic Base Files. A committee began the work in 1965 and George Farnsworth named it DIME in August 1967.',
          {
            origin: 'USA',
            children: [
              item(
                'tiger-line',
                'TIGER',
                1990,
                'micro',
                'concept',
                'The first nationwide digital map of US roads, boundaries and water, built by the Census Bureau with the USGS during the 1980s for the 1990 census, where it replaced the DIME files. As a government work it is free, and it became the base map under many commercial and open maps.',
                { origin: 'USA' },
              ),
            ],
          },
        ),
      ],
    ),
    group(
      'gis-commercial',
      'Commercial and Government GIS',
      'micro',
      'GIS leaves the research lab: packages of the 1980s that brought map analysis to agencies and companies.',
      [
        item(
          'grass-gis',
          'GRASS GIS',
          1982,
          'micro',
          'concept',
          'The Geographic Resources Analysis Support System, started in 1982 by the US Army Construction Engineering Research Laboratory for land management and environmental planning, on Unix and VAX. Public domain at first, it moved to the GPL in 1999 and is still developed by an open community.',
          { origin: 'USA' },
        ),
      ],
    ),
    group(
      'gis-open-web',
      'Open Source and Web Maps',
      'modern',
      'Free geospatial software and maps on the web: spatial databases, open desktop GIS, a volunteer world map, a streaming globe and the libraries that put maps in web pages.',
      [
        item(
          'postgis',
          'PostGIS',
          2001,
          'modern',
          'concept',
          'An extension that adds geographic objects and spatial queries to PostgreSQL, following the OGC Simple Features for SQL specification. Refractions Research of Victoria, Canada released version 0.1 at the end of May 2001 under the GPL; 1.0 followed in April 2005.',
          { origin: 'Canada' },
        ),
        item(
          'qgis',
          'QGIS',
          2002,
          'modern',
          'concept',
          'A free desktop GIS for viewing, editing and analysing map data, begun by Gary Sherman in early 2002 as Quantum GIS. It joined the Open Source Geospatial Foundation’s incubator in 2007, reached 1.0 in January 2009, and can drive GRASS from its own interface.',
        ),
        item(
          'openstreetmap',
          'OpenStreetMap',
          2004,
          'modern',
          'concept',
          'A free map of the world drawn by volunteers from surveys, GPS traces and aerial imagery. Steve Coast founded it in 2004 at University College London because the Ordnance Survey did not release its data freely, and made the first edit that December after cycling round Regent’s Park with a GPS unit.',
          { origin: 'England' },
        ),
        item(
          'google-earth',
          'Google Earth',
          2005,
          'modern',
          'concept',
          'A 3D globe built from satellite images, aerial photos and GIS data. It began as a spinning globe demo at Intrinsic Graphics, became Keyhole’s EarthViewer, and after Google bought Keyhole in October 2004 it relaunched as Google Earth in 2005; other Keyhole technology went into Google Maps.',
          { origin: 'USA' },
        ),
        item(
          'leaflet',
          'Leaflet',
          2011,
          'modern',
          'component',
          'A small open source JavaScript library for interactive web maps with tiled layers, markers and GeoJSON. Volodymyr Agafonkin started it in 2010 at the map provider CloudMade, which announced its first release in May 2011; he joined Mapbox in 2013.',
        ),
      ],
    ),
  ],
)
