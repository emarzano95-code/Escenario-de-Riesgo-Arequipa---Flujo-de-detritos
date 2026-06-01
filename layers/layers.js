ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-72.283531, -16.799550, -70.804085, -15.921892]);
var wms_layers = [];


        var lyr_OpenStreetMapsStandar_0 = new ol.layer.Tile({
            'title': 'OpenStreetMaps Standar',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_CartoDbDarkMatter_1 = new ol.layer.Tile({
            'title': 'CartoDb Dark Matter',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
            })
        });

        var lyr_CartoDbPositron_2 = new ol.layer.Tile({
            'title': 'CartoDb Positron',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_3 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_4 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 0.850000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Arequipa_5 = new ol.format.GeoJSON();
var features_Arequipa_5 = format_Arequipa_5.readFeatures(json_Arequipa_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Arequipa_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Arequipa_5.addFeatures(features_Arequipa_5);
var lyr_Arequipa_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Arequipa_5, 
                style: style_Arequipa_5,
                popuplayertitle: 'Arequipa',
                interactive: true,
                title: '<img src="styles/legend/Arequipa_5.png" /> Arequipa'
            });
var format_NivelesIE_6 = new ol.format.GeoJSON();
var features_NivelesIE_6 = format_NivelesIE_6.readFeatures(json_NivelesIE_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_NivelesIE_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NivelesIE_6.addFeatures(features_NivelesIE_6);
var lyr_NivelesIE_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NivelesIE_6, 
                style: style_NivelesIE_6,
                popuplayertitle: 'Niveles I.E.:',
                interactive: true,
    title: 'Niveles I.E.:<br />\
    <img src="styles/legend/NivelesIE_6_0.png" /> Baja<br />\
    <img src="styles/legend/NivelesIE_6_1.png" /> Media<br />\
    <img src="styles/legend/NivelesIE_6_2.png" /> Alta<br />\
    <img src="styles/legend/NivelesIE_6_3.png" /> Muy alta<br />' });
var format_Nivelesdevulnerabilidad_7 = new ol.format.GeoJSON();
var features_Nivelesdevulnerabilidad_7 = format_Nivelesdevulnerabilidad_7.readFeatures(json_Nivelesdevulnerabilidad_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Nivelesdevulnerabilidad_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nivelesdevulnerabilidad_7.addFeatures(features_Nivelesdevulnerabilidad_7);
var lyr_Nivelesdevulnerabilidad_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nivelesdevulnerabilidad_7, 
                style: style_Nivelesdevulnerabilidad_7,
                popuplayertitle: 'Niveles de vulnerabilidad:',
                interactive: true,
    title: 'Niveles de vulnerabilidad:<br />\
    <img src="styles/legend/Nivelesdevulnerabilidad_7_0.png" /> Baja<br />\
    <img src="styles/legend/Nivelesdevulnerabilidad_7_1.png" /> Media<br />\
    <img src="styles/legend/Nivelesdevulnerabilidad_7_2.png" /> Alta<br />\
    <img src="styles/legend/Nivelesdevulnerabilidad_7_3.png" /> Muy alta<br />' });
var lyr_Nivelesdepeligro_8 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Niveles de peligro:<br />\
    <img src="styles/legend/Nivelesdepeligro_8_0.png" /> <= 0<br />\
    <img src="styles/legend/Nivelesdepeligro_8_1.png" /> 0 - 71<br />\
    <img src="styles/legend/Nivelesdepeligro_8_2.png" /> 71 - 141<br />\
    <img src="styles/legend/Nivelesdepeligro_8_3.png" /> 141 - 266<br />\
    <img src="styles/legend/Nivelesdepeligro_8_4.png" /> > 266<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Nivelesdepeligro_8.png",
            attributions: ' ',
            projection: 'EPSG:4326',
            alwaysInRange: true,
            imageExtent: [-72.283531, -16.799550, -70.804085, -15.921892]
        })
    });
var format_InstitucioneseducativasArequipa_9 = new ol.format.GeoJSON();
var features_InstitucioneseducativasArequipa_9 = format_InstitucioneseducativasArequipa_9.readFeatures(json_InstitucioneseducativasArequipa_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_InstitucioneseducativasArequipa_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InstitucioneseducativasArequipa_9.addFeatures(features_InstitucioneseducativasArequipa_9);
var lyr_InstitucioneseducativasArequipa_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InstitucioneseducativasArequipa_9, 
                style: style_InstitucioneseducativasArequipa_9,
                popuplayertitle: 'Instituciones educativas - Arequipa',
                interactive: true,
                title: '<img src="styles/legend/InstitucioneseducativasArequipa_9.png" /> Instituciones educativas - Arequipa'
            });
var format_CentrospobladosArequipa_10 = new ol.format.GeoJSON();
var features_CentrospobladosArequipa_10 = format_CentrospobladosArequipa_10.readFeatures(json_CentrospobladosArequipa_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_CentrospobladosArequipa_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CentrospobladosArequipa_10.addFeatures(features_CentrospobladosArequipa_10);
var lyr_CentrospobladosArequipa_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CentrospobladosArequipa_10, 
                style: style_CentrospobladosArequipa_10,
                popuplayertitle: 'Centros poblados - Arequipa',
                interactive: true,
                title: '<img src="styles/legend/CentrospobladosArequipa_10.png" /> Centros poblados - Arequipa'
            });
var group_Elementosexpuestosanalizados = new ol.layer.Group({
                                layers: [lyr_InstitucioneseducativasArequipa_9,lyr_CentrospobladosArequipa_10,],
                                fold: 'open',
                                title: 'Elementos expuestos analizados:'});
var group_PeligroFlujodedetritos = new ol.layer.Group({
                                layers: [lyr_Nivelesdepeligro_8,],
                                fold: 'open',
                                title: 'Peligro: Flujo de detritos'});
var group_VulnerabilidadCentrosPoblados = new ol.layer.Group({
                                layers: [lyr_Nivelesdevulnerabilidad_7,],
                                fold: 'open',
                                title: 'Vulnerabilidad: Centros Poblados'});
var group_Exposicinalpeligroflujodedetritos = new ol.layer.Group({
                                layers: [lyr_NivelesIE_6,],
                                fold: 'open',
                                title: 'Exposición al peligro (flujo de detritos)'});
var group_RiesgoFlujodedetritos = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Riesgo: Flujo de detritos'});
var group_LmiteprovinciaArequipa = new ol.layer.Group({
                                layers: [lyr_Arequipa_5,],
                                fold: 'open',
                                title: 'Límite provincia Arequipa'});
var group_Mapasbase = new ol.layer.Group({
                                layers: [lyr_OpenStreetMapsStandar_0,lyr_CartoDbDarkMatter_1,lyr_CartoDbPositron_2,lyr_GoogleSatelliteHybrid_3,lyr_GoogleSatellite_4,],
                                fold: 'open',
                                title: 'Mapas base'});

lyr_OpenStreetMapsStandar_0.setVisible(false);lyr_CartoDbDarkMatter_1.setVisible(false);lyr_CartoDbPositron_2.setVisible(false);lyr_GoogleSatelliteHybrid_3.setVisible(false);lyr_GoogleSatellite_4.setVisible(false);lyr_Arequipa_5.setVisible(true);lyr_NivelesIE_6.setVisible(true);lyr_Nivelesdevulnerabilidad_7.setVisible(true);lyr_Nivelesdepeligro_8.setVisible(true);lyr_InstitucioneseducativasArequipa_9.setVisible(true);lyr_CentrospobladosArequipa_10.setVisible(true);
var layersList = [group_Mapasbase,group_LmiteprovinciaArequipa,group_Exposicinalpeligroflujodedetritos,group_VulnerabilidadCentrosPoblados,group_PeligroFlujodedetritos,group_Elementosexpuestosanalizados];
lyr_Arequipa_5.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'CODDEP': 'CODDEP', 'DEPARTAMEN': 'DEPARTAMEN', 'CODPROV': 'CODPROV', 'PROVINCIA': 'PROVINCIA', 'CAPITAL': 'CAPITAL', 'FUENTE': 'FUENTE', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_NivelesIE_6.set('fieldAliases', {'OBJECTID': 'ID', 'N_DIFAT': 'N_DIFAT', 'COD_MOD': 'COD_MOD', 'CEN_EDU': 'Centro educativo', 'D_NIV_MOD': 'Nivel-modalidad', 'D_TIPSSEXO': 'D_TIPSSEXO', 'D_GESTION': 'D_GESTION', 'D_GES_DEP': 'D_GES_DEP', 'CEN_POB': 'Centro poblado', 'DAREACENSO': 'DAREACENSO', 'CODGEO': 'CODGEO', 'D_DPTO': 'D_DPTO', 'D_PROV': 'D_PROV', 'D_DIST': 'D_DIST', 'D_REGION': 'D_REGION', 'CODOOII': 'CODOOII', 'D_DREUGEL': 'DRE UGEL', 'NLAT_IE': 'Latitud', 'NLONG_IE': 'Longitud', 'D_COD_TUR': 'D_COD_TUR', 'TALUM_HOM': 'TALUM_HOM', 'TALUM_MUJ': 'TALUM_MUJ', 'TALUMNO': 'Total alumnos', 'TDOCENTE': 'Total docentes', 'TSECCION': 'TSECCION', 'P_FD_V': 'Valor peligro', 'P_FD_N': 'Exposición a peligro', });
lyr_Nivelesdevulnerabilidad_7.set('fieldAliases', {'OBJECTID': 'ID', 'cod_dpto': 'cod_dpto', 'nom_dpto': 'Departamento', 'cod_prov': 'cod_prov', 'nom_prov': 'Provincia', 'cod_dist': 'cod_dist', 'nom_dist': 'Distrito', 'cod_ccpp': 'cod_ccpp', 'nom_ccpp': 'Centro poblado', 'cp_etiq': 'Etiqueta', 'lat': 'Latitud', 'long': 'Longitud', 'tipo': 'Tipo', 'num_viv_pa': 'Viviendas', 'pob_total': 'Población total', 'P_FD_P': 'P_FD_P', 'P_FD_N': 'P_FD_N', 'V_FD_V': 'Valor vulnerabilidad', 'V_FD_N': 'Nivel vulnerabilidad', 'R_FD_R': 'Rango riesgo', 'R_FD_N': 'Nivel de riesgo', });
lyr_InstitucioneseducativasArequipa_9.set('fieldAliases', {'OBJECTID': 'ID', 'N_DIFAT': 'N_DIFAT', 'COD_MOD': 'COD_MOD', 'CEN_EDU': 'Centro educativo', 'D_NIV_MOD': 'Nivel - modalidad', 'D_TIPSSEXO': 'Sexo', 'D_GESTION': 'Gestión', 'D_GES_DEP': 'D_GES_DEP', 'CEN_POB': 'Centro poblado', 'DAREACENSO': 'DAREACENSO', 'CODGEO': 'CODGEO', 'D_DPTO': 'D_DPTO', 'D_PROV': 'D_PROV', 'D_DIST': 'D_DIST', 'D_REGION': 'D_REGION', 'CODOOII': 'CODOOII', 'D_DREUGEL': 'DRE UGEL', 'NLAT_IE': 'Latitud', 'NLONG_IE': 'Longitud', 'D_COD_TUR': 'D_COD_TUR', 'TALUM_HOM': 'Total hombres', 'TALUM_MUJ': 'Total mujeres', 'TALUMNO': 'Total Alumnos', 'TDOCENTE': 'Total docentes', 'TSECCION': 'TSECCION', 'P_FD_V': 'Valor peligro', 'P_FD_N': 'Nivel peligro', });
lyr_CentrospobladosArequipa_10.set('fieldAliases', {'OBJECTID': 'ID', 'cod_dpto': 'cod_dpto', 'nom_dpto': 'Departamento', 'cod_prov': 'cod_prov', 'nom_prov': 'Provincia', 'cod_dist': 'cod_dist', 'nom_dist': 'Distrito', 'cod_ccpp': 'cod_ccpp', 'nom_ccpp': 'Centro poblado', 'cp_etiq': 'Etiqueta', 'lat': 'Latitud', 'long': 'Longitud', 'tipo': 'Tipo', 'num_viv_pa': 'Número de viviendas', 'pob_total': 'Población total', 'P_FD_P': 'P_FD_P', 'P_FD_N': 'Nivel peligro', 'V_FD_V': 'Valor vulnerabilidad', 'V_FD_N': 'Nivel Vulnerabilidad', 'R_FD_R': 'Rango riesgo', 'R_FD_N': 'Nivel de riesgo', });
lyr_Arequipa_5.set('fieldImages', {'OBJECTID_1': 'TextEdit', 'OBJECTID': 'TextEdit', 'CODDEP': 'TextEdit', 'DEPARTAMEN': 'TextEdit', 'CODPROV': 'TextEdit', 'PROVINCIA': 'TextEdit', 'CAPITAL': 'TextEdit', 'FUENTE': 'TextEdit', 'Shape_Leng': '', 'Shape_Area': 'TextEdit', });
lyr_NivelesIE_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'N_DIFAT': 'Range', 'COD_MOD': 'Range', 'CEN_EDU': 'TextEdit', 'D_NIV_MOD': 'TextEdit', 'D_TIPSSEXO': 'TextEdit', 'D_GESTION': 'TextEdit', 'D_GES_DEP': 'TextEdit', 'CEN_POB': 'TextEdit', 'DAREACENSO': 'TextEdit', 'CODGEO': 'Range', 'D_DPTO': 'TextEdit', 'D_PROV': 'TextEdit', 'D_DIST': 'TextEdit', 'D_REGION': 'TextEdit', 'CODOOII': 'Range', 'D_DREUGEL': 'TextEdit', 'NLAT_IE': 'TextEdit', 'NLONG_IE': 'TextEdit', 'D_COD_TUR': 'TextEdit', 'TALUM_HOM': 'Range', 'TALUM_MUJ': 'Range', 'TALUMNO': 'Range', 'TDOCENTE': 'Range', 'TSECCION': 'Range', 'P_FD_V': 'TextEdit', 'P_FD_N': 'TextEdit', });
lyr_Nivelesdevulnerabilidad_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'cod_dpto': 'TextEdit', 'nom_dpto': 'TextEdit', 'cod_prov': 'TextEdit', 'nom_prov': 'TextEdit', 'cod_dist': 'TextEdit', 'nom_dist': 'TextEdit', 'cod_ccpp': 'TextEdit', 'nom_ccpp': 'TextEdit', 'cp_etiq': 'TextEdit', 'lat': 'TextEdit', 'long': 'TextEdit', 'tipo': 'TextEdit', 'num_viv_pa': 'TextEdit', 'pob_total': 'TextEdit', 'P_FD_P': 'TextEdit', 'P_FD_N': 'TextEdit', 'V_FD_V': 'TextEdit', 'V_FD_N': 'TextEdit', 'R_FD_R': 'TextEdit', 'R_FD_N': 'TextEdit', });
lyr_InstitucioneseducativasArequipa_9.set('fieldImages', {'OBJECTID': 'TextEdit', 'N_DIFAT': 'Range', 'COD_MOD': 'Range', 'CEN_EDU': 'TextEdit', 'D_NIV_MOD': 'TextEdit', 'D_TIPSSEXO': 'TextEdit', 'D_GESTION': 'TextEdit', 'D_GES_DEP': 'TextEdit', 'CEN_POB': 'TextEdit', 'DAREACENSO': 'TextEdit', 'CODGEO': 'Range', 'D_DPTO': 'TextEdit', 'D_PROV': 'TextEdit', 'D_DIST': 'TextEdit', 'D_REGION': 'TextEdit', 'CODOOII': 'Range', 'D_DREUGEL': 'TextEdit', 'NLAT_IE': 'TextEdit', 'NLONG_IE': 'TextEdit', 'D_COD_TUR': 'TextEdit', 'TALUM_HOM': 'Range', 'TALUM_MUJ': 'Range', 'TALUMNO': 'Range', 'TDOCENTE': 'Range', 'TSECCION': 'Range', 'P_FD_V': 'TextEdit', 'P_FD_N': 'TextEdit', });
lyr_CentrospobladosArequipa_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'cod_dpto': 'TextEdit', 'nom_dpto': 'TextEdit', 'cod_prov': 'TextEdit', 'nom_prov': 'TextEdit', 'cod_dist': 'TextEdit', 'nom_dist': 'TextEdit', 'cod_ccpp': 'TextEdit', 'nom_ccpp': 'TextEdit', 'cp_etiq': 'TextEdit', 'lat': 'TextEdit', 'long': 'TextEdit', 'tipo': 'TextEdit', 'num_viv_pa': 'TextEdit', 'pob_total': 'TextEdit', 'P_FD_P': 'TextEdit', 'P_FD_N': 'TextEdit', 'V_FD_V': 'TextEdit', 'V_FD_N': 'TextEdit', 'R_FD_R': 'TextEdit', 'R_FD_N': 'TextEdit', });
lyr_Arequipa_5.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'CODDEP': 'no label', 'DEPARTAMEN': 'no label', 'CODPROV': 'no label', 'PROVINCIA': 'inline label - always visible', 'CAPITAL': 'inline label - always visible', 'FUENTE': 'no label', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_NivelesIE_6.set('fieldLabels', {'OBJECTID': 'no label', 'N_DIFAT': 'no label', 'COD_MOD': 'no label', 'CEN_EDU': 'inline label - always visible', 'D_NIV_MOD': 'no label', 'D_TIPSSEXO': 'no label', 'D_GESTION': 'no label', 'D_GES_DEP': 'no label', 'CEN_POB': 'inline label - always visible', 'DAREACENSO': 'no label', 'CODGEO': 'no label', 'D_DPTO': 'no label', 'D_PROV': 'no label', 'D_DIST': 'no label', 'D_REGION': 'no label', 'CODOOII': 'no label', 'D_DREUGEL': 'inline label - always visible', 'NLAT_IE': 'inline label - always visible', 'NLONG_IE': 'inline label - always visible', 'D_COD_TUR': 'no label', 'TALUM_HOM': 'inline label - always visible', 'TALUM_MUJ': 'inline label - always visible', 'TALUMNO': 'inline label - always visible', 'TDOCENTE': 'inline label - always visible', 'TSECCION': 'no label', 'P_FD_V': 'inline label - always visible', 'P_FD_N': 'inline label - always visible', });
lyr_Nivelesdevulnerabilidad_7.set('fieldLabels', {'OBJECTID': 'no label', 'cod_dpto': 'no label', 'nom_dpto': 'inline label - always visible', 'cod_prov': 'no label', 'nom_prov': 'inline label - always visible', 'cod_dist': 'no label', 'nom_dist': 'inline label - always visible', 'cod_ccpp': 'no label', 'nom_ccpp': 'inline label - always visible', 'cp_etiq': 'no label', 'lat': 'inline label - always visible', 'long': 'inline label - always visible', 'tipo': 'no label', 'num_viv_pa': 'no label', 'pob_total': 'no label', 'P_FD_P': 'no label', 'P_FD_N': 'no label', 'V_FD_V': 'inline label - always visible', 'V_FD_N': 'inline label - always visible', 'R_FD_R': 'no label', 'R_FD_N': 'no label', });
lyr_InstitucioneseducativasArequipa_9.set('fieldLabels', {'OBJECTID': 'no label', 'N_DIFAT': 'no label', 'COD_MOD': 'no label', 'CEN_EDU': 'inline label - always visible', 'D_NIV_MOD': 'inline label - always visible', 'D_TIPSSEXO': 'inline label - always visible', 'D_GESTION': 'inline label - always visible', 'D_GES_DEP': 'no label', 'CEN_POB': 'no label', 'DAREACENSO': 'no label', 'CODGEO': 'no label', 'D_DPTO': 'no label', 'D_PROV': 'no label', 'D_DIST': 'no label', 'D_REGION': 'no label', 'CODOOII': 'no label', 'D_DREUGEL': 'inline label - always visible', 'NLAT_IE': 'inline label - always visible', 'NLONG_IE': 'inline label - always visible', 'D_COD_TUR': 'no label', 'TALUM_HOM': 'inline label - always visible', 'TALUM_MUJ': 'inline label - always visible', 'TALUMNO': 'inline label - always visible', 'TDOCENTE': 'inline label - always visible', 'TSECCION': 'no label', 'P_FD_V': 'no label', 'P_FD_N': 'no label', });
lyr_CentrospobladosArequipa_10.set('fieldLabels', {'OBJECTID': 'no label', 'cod_dpto': 'no label', 'nom_dpto': 'inline label - always visible', 'cod_prov': 'no label', 'nom_prov': 'inline label - always visible', 'cod_dist': 'no label', 'nom_dist': 'inline label - always visible', 'cod_ccpp': 'no label', 'nom_ccpp': 'inline label - always visible', 'cp_etiq': 'no label', 'lat': 'inline label - always visible', 'long': 'inline label - always visible', 'tipo': 'inline label - always visible', 'num_viv_pa': 'inline label - always visible', 'pob_total': 'inline label - always visible', 'P_FD_P': 'no label', 'P_FD_N': 'no label', 'V_FD_V': 'no label', 'V_FD_N': 'no label', 'R_FD_R': 'no label', 'R_FD_N': 'no label', });
lyr_CentrospobladosArequipa_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});