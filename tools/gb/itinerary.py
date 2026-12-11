"""England journey: ordered legs per page. Each leg is (mode, stops); a leg starts where the previous one ended.
Train stops are stations snapped to Network Rail track; car/bus stops are street points routed by OSRM;
ferry stops are hand-placed river points; plane legs are great circles drawn by the site."""

STATIONS = {
    'paddington': (-.1759, 51.5154), 'heathrow': (-.4544, 51.4713), 'londonbridge': (-.0864, 51.5050),
    'greenwich': (-.0134, 51.4781), 'stp': (-.1260, 51.5320), 'cambridge': (.1375, 52.1943),
    'ashford': (.8760, 51.1430), 'canterbury_w': (1.0753, 51.2843), 'canterbury_e': (1.0752, 51.2743),
    'dover': (1.3050, 51.1260), 'brighton': (-.1410, 50.8290), 'portsmouth': (-1.1086, 50.7969),
    'salisbury': (-1.8063, 51.0705), 'exeter': (-3.5430, 50.7290), 'penzance': (-5.5320, 50.1220),
    'bristol': (-2.5810, 51.4490), 'bath': (-2.3570, 51.3780), 'stratford': (-1.7165, 52.1944),
    'moorst': (-1.8925, 52.4791), 'lime': (-2.9780, 53.4070), 'piccadilly': (-2.2300, 53.4770),
    'edale': (-1.8170, 53.3640), 'sheffield': (-1.4620, 53.3780), 'york': (-1.0930, 53.9580),
    'durham': (-1.5817, 54.7793), 'newcastle': (-1.6170, 54.9680), 'windermere': (-2.9040, 54.3790),
    'oxenholme': (-2.7210, 54.3050), 'preston': (-2.7080, 53.7540), 'mairport': (-2.2730, 53.3650),
    'reading': (-.9710, 51.4590), 'leeds': (-1.5470, 53.7950),
}
ROAD = {
    'paddington': (-.1765, 51.5163), 'westminster': (-.1254, 51.5005), 'dover': (1.3045, 51.1263),
    'battle': (.4878, 50.9143), 'brighton': (-.1408, 50.8285), 'portsmouth': (-1.1066, 50.7975),
    'stonehenge': (-1.8566, 51.1831), 'salisbury': (-1.8060, 51.0710), 'bath': (-2.3575, 51.3775),
    'castlecombe': (-2.2264, 51.4992), 'bibury': (-1.8336, 51.7586), 'oxford': (-1.2581, 51.7523),
    'stratford': (-1.7082, 52.1938), 'moorst': (-1.8920, 52.4795), 'ironbridge': (-2.4856, 52.6281),
    'lime': (-2.9775, 53.4075), 'york': (-1.0924, 53.9583), 'whitby': (-.6081, 54.4879),
    'durham': (-1.5815, 54.7790), 'newcastle': (-1.6175, 54.9685), 'housesteads': (-2.3296, 55.0059),
    'windermere': (-2.9032, 54.3791),
}
# Thames river-bus points (Westminster Pier → Tower Pier → Greenwich Pier), following the river bends.
RIVER = {
    'wpier': [(-.1236, 51.5017), (-.1222, 51.5045), (-.1205, 51.5068), (-.1170, 51.5093), (-.1100, 51.5100),
              (-.1035, 51.5097), (-.0950, 51.5088), (-.0880, 51.5079), (-.0820, 51.5072), (-.0795, 51.5068)],
    'tpier': [(-.0795, 51.5068), (-.0720, 51.5052), (-.0620, 51.5058), (-.0500, 51.5072), (-.0390, 51.5085),
              (-.0320, 51.5068), (-.0300, 51.5030), (-.0305, 51.4975), (-.0280, 51.4920), (-.0220, 51.4870),
              (-.0150, 51.4842), (-.0099, 51.4833)],
}
ARRIVAL = (-.4544, 51.4713)        # Heathrow Central (terminals 2–3)
ISTANBUL = (28.7519, 41.2753)     # Istanbul Airport

# page id → legs; 'walk' is a short station/forecourt transfer
STAGES = [
    ('londra', [('train', 'heathrow paddington'), ('walk', ''), ('bus', 'paddington westminster')]),
    ('thames-tekne', [('ferry', 'wpier')]),
    ('greenwich', [('ferry', 'tpier')]),
    ('cambridge', [('train', 'greenwich londonbridge stp cambridge')]),
    ('canterbury', [('train', 'cambridge stp ashford canterbury_w')]),
    ('dover', [('walk', 'canterbury_e'), ('train', 'canterbury_e dover')]),
    ('brighton', [('walk', ''), ('car', 'dover battle brighton')]),
    ('portsmouth', [('walk', ''), ('train', 'brighton portsmouth')]),
    ('stonehenge', [('walk', ''), ('car', 'portsmouth stonehenge')]),
    ('cornwall', [('car', 'stonehenge salisbury'), ('walk', ''), ('train', 'salisbury exeter penzance')]),
    ('bristol', [('train', 'penzance exeter bristol')]),
    ('bath', [('train', 'bristol bath')]),
    ('cotswolds', [('walk', ''), ('car', 'bath castlecombe bibury')]),
    ('oxford', [('car', 'bibury oxford')]),
    ('stratford', [('car', 'oxford stratford')]),
    ('birmingham', [('walk', ''), ('train', 'stratford moorst')]),
    ('ironbridge', [('walk', ''), ('car', 'moorst ironbridge')]),
    ('liverpool', [('car', 'ironbridge lime')]),
    ('manchester', [('walk', ''), ('train', 'lime piccadilly')]),
    ('peak-district', [('train', 'piccadilly edale')]),
    ('york', [('train', 'edale sheffield york')]),
    ('whitby', [('walk', ''), ('car', 'york whitby')]),
    ('durham', [('car', 'whitby durham')]),
    ('newcastle', [('walk', ''), ('train', 'durham newcastle')]),
    ('hadrian', [('walk', ''), ('car', 'newcastle housesteads')]),
    ('goller', [('car', 'housesteads windermere')]),
    ('donus', [('walk', ''), ('train', 'windermere oxenholme preston mairport'), ('plane', 'ist')]),
]
