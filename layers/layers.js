var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_ROW_1 = new ol.format.GeoJSON();
var features_ROW_1 = format_ROW_1.readFeatures(json_ROW_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ROW_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ROW_1.addFeatures(features_ROW_1);
var lyr_ROW_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ROW_1, 
                style: style_ROW_1,
                popuplayertitle: 'ROW',
                interactive: true,
                title: '<img src="styles/legend/ROW_1.png" /> ROW'
            });
var format_Kelpulokerto_2 = new ol.format.GeoJSON();
var features_Kelpulokerto_2 = format_Kelpulokerto_2.readFeatures(json_Kelpulokerto_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kelpulokerto_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kelpulokerto_2.addFeatures(features_Kelpulokerto_2);
var lyr_Kelpulokerto_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kelpulokerto_2, 
                style: style_Kelpulokerto_2,
                popuplayertitle: 'Kelpulokerto',
                interactive: true,
                title: '<img src="styles/legend/Kelpulokerto_2.png" /> Kelpulokerto'
            });

lyr_ESRISatellite_0.setVisible(true);lyr_ROW_1.setVisible(true);lyr_Kelpulokerto_2.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_ROW_1,lyr_Kelpulokerto_2];
lyr_ROW_1.set('fieldAliases', {'Id': 'Id', });
lyr_Kelpulokerto_2.set('fieldAliases', {'nib': 'nib', 'nama_pemil': 'nama_pemil', 'Shape_Area': 'Shape_Area', 'Shape_Leng': 'Shape_Leng', 'Status': 'Status', 'Desa': 'Desa', 'Kecamatan': 'Kecamatan', 'Kabupaten': 'Kabupaten', 'Konstruksi': 'Konstruksi', 'Keterangan': 'Keterangan', });
lyr_ROW_1.set('fieldImages', {'Id': 'Range', });
lyr_Kelpulokerto_2.set('fieldImages', {'nib': '', 'nama_pemil': '', 'Shape_Area': '', 'Shape_Leng': '', 'Status': '', 'Desa': '', 'Kecamatan': '', 'Kabupaten': '', 'Konstruksi': '', 'Keterangan': '', });
lyr_ROW_1.set('fieldLabels', {'Id': 'no label', });
lyr_Kelpulokerto_2.set('fieldLabels', {'nib': 'inline label - visible with data', 'nama_pemil': 'inline label - visible with data', 'Shape_Area': 'inline label - always visible', 'Shape_Leng': 'inline label - visible with data', 'Status': 'inline label - visible with data', 'Desa': 'inline label - visible with data', 'Kecamatan': 'inline label - visible with data', 'Kabupaten': 'inline label - visible with data', 'Konstruksi': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', });
lyr_Kelpulokerto_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});