var wms_layers = [];


        var lyr_ESRINationalGeographic_0 = new ol.layer.Tile({
            'title': 'ESRI National Geographic',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_JenisTanahAmpekKoto_1 = new ol.format.GeoJSON();
var features_JenisTanahAmpekKoto_1 = format_JenisTanahAmpekKoto_1.readFeatures(json_JenisTanahAmpekKoto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JenisTanahAmpekKoto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JenisTanahAmpekKoto_1.addFeatures(features_JenisTanahAmpekKoto_1);
var lyr_JenisTanahAmpekKoto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JenisTanahAmpekKoto_1, 
                style: style_JenisTanahAmpekKoto_1,
                popuplayertitle: 'Jenis Tanah Ampek Koto',
                interactive: true,
                title: '<img src="styles/legend/JenisTanahAmpekKoto_1.png" /> Jenis Tanah Ampek Koto'
            });
var lyr_PetaErodibilitasKecAmpekKoto_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Peta Erodibilitas Kec Ampek Koto<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/PetaErodibilitasKecAmpekKoto_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [11160912.419381, -43540.077741, 11173276.044282, -30277.665899]
        })
    });

lyr_ESRINationalGeographic_0.setVisible(true);lyr_JenisTanahAmpekKoto_1.setVisible(true);lyr_PetaErodibilitasKecAmpekKoto_2.setVisible(true);
var layersList = [lyr_ESRINationalGeographic_0,lyr_JenisTanahAmpekKoto_1,lyr_PetaErodibilitasKecAmpekKoto_2];
lyr_JenisTanahAmpekKoto_1.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'Jenis Tana': 'Jenis Tana', 'Nilai K': 'Nilai K', });
lyr_JenisTanahAmpekKoto_1.set('fieldImages', {'fid': 'Hidden', 'DN': 'Hidden', 'Jenis Tana': 'TextEdit', 'Nilai K': 'TextEdit', });
lyr_JenisTanahAmpekKoto_1.set('fieldLabels', {'Jenis Tana': 'inline label - always visible', 'Nilai K': 'inline label - always visible', });
lyr_JenisTanahAmpekKoto_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});