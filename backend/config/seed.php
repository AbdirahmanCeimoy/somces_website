<?php
require_once __DIR__ . '/db.php';

$db = getDB();

// Create admin user
$hash = password_hash('somces4218', PASSWORD_DEFAULT);
$stmt = $db->prepare('INSERT IGNORE INTO users (username, password, full_name) VALUES (?, ?, ?)');
$stmt->execute(['somces@dmin4218', $hash, 'SOMCES Admin']);
echo "Admin user created (username: somces@dmin4218, password: somces4218)\n";

// Seed projects from company.ts data
$projects = [
    ['JCC Tower — Design & Supervision', 'Real Estate Investment Company (RICOM)', '2023 – 2026', '$189,690', 'Buildings', 'Mogadishu', 'Consultancy service contract for the provision of engineering design and construction supervision of the JCC Tower in Mogadishu.', '/images/projects/jcc-tower.jpeg', 'Consultancy'],
    ['Mogadishu National Stadium — Sports City', 'Blue Light General Services', '2025', '$44,955', 'Buildings', 'Mogadishu', "Engineering design and assessment for Somalia's largest sports complex: main stadium, aquatics centre, training pitches, hospitality precinct.", '/images/projects/mogadishu-stadium.jpeg', 'Consultancy'],
    ['Ugaas Noor International Airport — Terminal Design', 'In-house design portfolio', '2024', null, 'Aviation', 'Somalia', 'Full terminal design including apron and aircraft-stand layout, runway design, and passenger check-in hall interior concepts.', '/images/projects/ugaas-noor-airport.jpeg', 'Consultancy'],
    ['SCAA Aden Abdulle International Airport — Rehabilitation', 'Somali Civil Aviation Authority', '2020', '$5,196', 'Aviation', 'Mogadishu', 'Engineering consulting services for rehabilitation of SCAA buildings at Aden Abdulle International Airport.', '/images/projects/airport-checkin.jpeg', 'Consultancy'],
    ['Shabelle River Flood Mitigation', 'Ministry of Agriculture & Irrigation (Hirshabelle)', 'Jul – Oct 2023', '$50,620', 'Flood', 'Hiran & Middle Shabelle', 'Rapid field assessment, technical drawings, BoQs and tender documents for flood mitigation along the Shabelle River.', '/images/projects/survey-field.jpeg', 'Consultancy'],
    ['El Barde Borehole Drilling & Auxiliary Works', 'UNDP', 'Apr 2018', '$26,364', 'Water', 'El Barde', 'Civil works including borehole drilling and auxiliary infrastructure in El Barde.', '/images/projects/el-barde-borehole.jpeg', 'Construction'],
    ['Xumbays Borehole & Water Supply System', 'UNICEF', 'Dec 2019', '$147,882', 'Water', 'Bari, Puntland', 'Drilling and equipping of boreholes and construction of water-supply system components.', '/images/projects/construction-site.jpeg', 'Construction'],
    ['CEEL Xagar Water Supply System', 'UNICEF', 'Aug 2021', '$141,672', 'Water', 'Mudug, Puntland', 'Drilling and equipping of boreholes and construction of water-supply system components in CEEL Xagar.', '/images/projects/power-generator.jpeg', 'Construction'],
    ['Elevated Water & Second Borehole', 'Somali Stability Fund (SSF)', 'Dec 2019', '$161,618', 'Water', 'Somalia', 'Drilling, casing, capping and equipping of a second new borehole and construction of elevated water tank.', '/images/projects/ssf-water-tank.jpeg', 'Construction'],
    ['Solar-Powered Irrigation Scheme for 225 HHs', 'SYPD', 'Dec 2024', '$110,040', 'Energy', 'Beledweyne, Hiran', 'Stationed solar-powered irrigation scheme for 225 households (including 140 female-headed households) in Beledweyne.', '/images/projects/survey-field.jpeg', 'Construction'],
    ['Keysaney Hospital — Maternity & Fistula Wards', 'Somali Red Crescent Society (SRCS)', 'Dec 2022', '$14,610', 'Health', 'Mogadishu', 'Engineering drawings, BoQs and tendering documents for rehabilitation of Maternity and Fistula wards.', '/images/projects/keysaney-hospital.jpeg', 'Consultancy'],
    ['GREDO New Office Design & Supervision', 'Gargaar Relief and Development Organization', 'Jan 2024 – May 2026', '$32,068', 'Buildings', 'Baidoa', 'Architectural and engineering design plus construction supervision of GREDO new office in Baidoa.', '/images/projects/construction-site.jpeg', 'Consultancy'],
    ['Kahda District IDP Camp — Shelter Planning', 'Human Appeal, Somalia', 'Apr – Oct 2020', '$60,000', 'Buildings', 'Mogadishu', 'Shelter technical planning for designing and budgeting a new IDP camp at Kahda District, Mogadishu.', '/images/projects/team-site.jpeg', 'Consultancy'],
    ['Labaale Secondary Canals Rehabilitation', 'FAO', 'Aug 2023', '$218,951', 'Infrastructure', 'Jowhar, Hirshabelle', 'Rehabilitation of Labaale Secondary Canals in Jowhar — part of broader irrigation and WASH programming.', '/images/projects/survey-field.jpeg', 'Construction'],
    ['IOM Ocean Plot — Electrical & Solar Optimization', 'International Organization for Migration (IOM)', 'Jan – Mar 2026', '$8,500', 'Energy', 'Somalia', 'Technical assessment and design for relocation and optimization of electrical infrastructure and solar power integration.', '/images/projects/iom-ocean-plot.jpeg', 'Consultancy'],
    ['Central Bank Office — Structural Assessment', 'Central Bank of Somalia', 'Mar 2026', '$2,000', 'Buildings', 'Mogadishu', 'Structural assessment and engineering evaluation of the existing Central Bank office building.', '/images/projects/central-bank.jpeg', 'Consultancy'],
    ['GIZ Architectural & Engineering Services', 'Deutsche Gesellschaft für Internationale Zusammenarbeit (GIZ)', 'Oct 2025 – Dec 2026', '$45,025', 'Buildings', 'Somalia', 'Framework architectural and engineering services contract supporting development programming.', '/images/projects/iom-ocean-plot.jpeg', 'Consultancy'],
    ['Irrigation Canal Rehabilitation & Supervision', 'SADAR Institute (SI)', 'Feb – Sep 2022', '$25,700', 'Infrastructure', 'Mogadishu', 'Surveying, designs, BoQs, tender documents and supervision for rehabilitation of irrigation canals and associated infrastructure.', '/images/projects/survey-field.jpeg', 'Consultancy'],
    ['Emergency Water Supply — IDP Camps', 'SADAR Institute (SI)', 'Jun – Nov 2022', '$76,565', 'Water', 'Mogadishu', 'Design and installation of emergency water-supply systems (boreholes, storage tanks, sanitation) at IDP camps in Mogadishu.', '/images/projects/ssf-water-tank.jpeg', 'Construction'],
    ['Health Facilities Engineering — Hiran', 'Hiran Development Program (HDP)', 'Jul 2021', '$19,200', 'Health', 'Hiran', 'Engineering consultancy work for five health facilities in Hiran, Southern Somalia.', '/images/projects/keysaney-hospital.jpeg', 'Consultancy'],
    ['Solar-Powered Irrigation & Fodder Storage', 'SADAR Institute (SI)', 'Feb – Apr 2024', '$38,550', 'Energy', 'Southwest / Jubbaland / Galmudug', 'Community-needs assessment and engineering design for a solar-powered irrigation system with integrated fodder-storage facilities.', '/images/projects/power-generator.jpeg', 'Consultancy'],
    ['YakaYaka Borehole — Additional 80m Depth', 'UNICEF', 'Dec 2022', '$45,563', 'Water', 'Somalia', 'Additional 80-metre depth drilling for the YakaYaka borehole project.', '/images/projects/el-barde-borehole.jpeg', 'Construction'],
    ['Garas Osman Borehole Water Supply System', 'ADRA', 'Sep 2024', '$394,980', 'Water', 'Raage Ceel, Jowhar, Hirshabelle', 'Construction of Garas Osman borehole water-supply system in Raage Ceel, Jowhar District.', '/images/projects/ssf-water-tank.jpeg', 'Construction'],
    ['Balcad Borehole Drilling & Construction', 'DirectAid', 'Dec 2024', null, 'Water', 'Balcad', 'Drilling and construction of Balcad borehole.', '/images/projects/el-barde-borehole.jpeg', 'Construction'],
    ['Raage Cele Borehole Drilling & Construction', 'DirectAid', 'Dec 2024', null, 'Water', 'Somalia', 'Drilling and construction of Raage Cele borehole.', '/images/projects/construction-site.jpeg', 'Construction'],
    ['Mahaday Borehole Drilling & Construction', 'DirectAid', 'Dec 2024', null, 'Water', 'Mahaday', 'Drilling and construction of Mahaday borehole.', '/images/projects/el-barde-borehole.jpeg', 'Construction'],
    ['Afgoy Borehole Rehabilitation — Solar & Water Kiosks', 'FAO', 'Aug 2023', null, 'Water', 'Afgoy', 'Rehabilitation of borehole with civil structures, solar pumping systems, and water kiosks in Afgoy.', '/images/projects/ssf-water-tank.jpeg', 'Construction'],
];

$stmt = $db->prepare('INSERT INTO projects (title, client, year, value, category, type, location, summary, image, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');

$count = 0;
foreach ($projects as $i => $p) {
    $type = $p[8] ?? 'Consultancy';
    $stmt->execute([$p[0], $p[1], $p[2], $p[3], $p[4], $type, $p[5], $p[6], $p[7], $i + 1]);
    $count++;
}
echo "Inserted {$count} projects\n";

// Seed clients
$clients = [
    ['UNICEF', '/images/clients/unicef.svg'],
    ['UNDP', '/images/clients/undp.png'],
    ['Somalia Stability Fund', '/images/clients/ssf.png'],
    ['SIMAD University', '/images/clients/simad.png'],
    ['ICRC', '/images/clients/icrc.png'],
    ['SCAA', '/images/clients/scaa.png'],
    ['SYPD', '/images/clients/sypd.png'],
    ['Somali Red Crescent (SRCS)', '/images/clients/srcs.png'],
    ['WFP', '/images/clients/wfp.png'],
    ['ADRA', '/images/clients/adra.png'],
    ['FAO', '/images/clients/fao.png'],
    ['Windle International', '/images/clients/windle.png'],
    ['DirectAid', '/images/clients/directaid.png'],
    ['GREDO', '/images/clients/gredo.png'],
    ['RICOM', '/images/clients/ricom.png'],
    ['Embassy of Kenya', '/images/clients/kenya-embassy.png'],
];

$stmt = $db->prepare('INSERT INTO clients (name, logo, sort_order) VALUES (?, ?, ?)');
foreach ($clients as $i => $c) {
    $stmt->execute([$c[0], $c[1], $i + 1]);
}
echo "Inserted " . count($clients) . " clients\n";
echo "\nDone! You can now login at /admin/login.php\n";
