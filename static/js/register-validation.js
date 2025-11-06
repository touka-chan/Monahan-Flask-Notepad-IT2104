document.addEventListener('DOMContentLoaded', function() {
    const provinceSelect = document.getElementById('province');
    const citySelect = document.getElementById('city');
    const barangaySelect = document.getElementById('barangay');
    const zipCodeDisplay = document.getElementById('zip_code'); 

    const addressData = {
        'Laguna': {
            'Alaminos': { barangays: ['Barangay I (Poblacion)', 'Barangay II (Poblacion)', 'Barangay III (Poblacion)', 'Barangay IV (Poblacion)', 'Barangay V (Poblacion)', 'Barangay VI (Poblacion)', 'Del Carmen', 'Palma', 'San Agustin', 'San Andres', 'San Benito', 'San Gregorio', 'San Ildefonso', 'San Juan', 'San Miguel'], zipCode: '4001' },
            'Bay': { barangays: ['Bitin', 'Calo', 'Dila', 'Maitim', 'Masaya', 'Paciano Rizal', 'Puypuy', 'San Antonio', 'San Isidro', 'San Nicolas', 'Santa Cruz', 'Santo Domingo', 'Tagumpay', 'Tranca'], zipCode: '4033' },
            'Biñan': { barangays: ['Biñan (Poblacion)', 'Bungahan', 'Canlalay', 'Casile', 'De La Paz', 'Ganado', 'Langkiwa', 'Loma', 'Malaban', 'Malamig', 'Mampalasan', 'Platero', 'Poblacion', 'San Antonio', 'San Francisco', 'San Jose', 'San Vicente', 'Santo Domingo', 'Santo Niño', 'Soro-soro', 'Timbao', 'Tubigan', 'Zapote'], zipCode: '4024' },
            'Cabuyao': { barangays: ['Baclaran', 'Banaybanay', 'Banlic', 'Barangay Dos', 'Barangay Tres', 'Barangay Uno', 'Bigaa', 'Butong', 'Casile', 'Diezmo', 'Gulod', 'Mamatid', 'Marinig', 'Niugan', 'Pittland', 'Pulo', 'Sala', 'San Isidro'], zipCode: '4025' },
            'Calamba': { barangays: ['Bagong Kalsada', 'Banadero', 'Banlic', 'Barandal', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5', 'Barangay 6', 'Barangay 7', 'Batino', 'Bubuyan', 'Bucal', 'Bunggo', 'Burol', 'Camaligan', 'Canlubang', 'Halang', 'Hornalan', 'Kay-Anlog', 'La Mesa', 'Laguerta', 'Lawa', 'Lecheria', 'Lingga', 'Looc', 'Mabato', 'Majada Labas', 'Makiling', 'Mapagong', 'Masili', 'Maunong', 'Mayapa', 'Milagrosa', 'Paciano Rizal', 'Palingon', 'Palo-Alto', 'Pansol', 'Parian', 'Prinza', 'Punta', 'Puting Lupa', 'Real', 'Saimsim', 'Sampiruhan', 'San Cristobal', 'San Jose', 'San Juan', 'Sirang Lupa', 'Sucol', 'Turbina', 'Ulango', 'Uwisan'], zipCode: '4027' },
            'Calauan': { barangays: ['Balayhangin', 'Bangyas', 'Dayap', 'Hanggan', 'Imok', 'Kanluran', 'Lamot 1', 'Lamot 2', 'Limao', 'Mabacan', 'Masiit', 'Paliparan', 'Perez', 'Prinza', 'San Isidro', 'Santo Tomas', 'Silangan'], zipCode: '4012' },
            'Cavinti': { barangays: ['Anglas', 'Bangco', 'Bukal', 'Bulajo', 'Cansuso', 'Duhat', 'Inao-awan', 'Kanluran Talaongan', 'Labayo', 'Layasin', 'Layug', 'Mahipon', 'Paowin', 'Poblacion', 'Silangan Talaongan', 'Sisilmin', 'Sumucab', 'Tibatib', 'Udia'], zipCode: '4013' },
            'Famy': { barangays: ['Asana', 'Bacong-Sigsigan', 'Bagong Pag-asa', 'Balitoc', 'Banaba', 'Batuhan', 'Bulihan', 'Caballero', 'Calumpang', 'Cuebang Bato', 'Damayan', 'Kapatalan', 'Kataypuanan', 'Liyang', 'Maate', 'Magdalo', 'Mayatba', 'Minayutan', 'Salangbato', 'Tunhac'], zipCode: '4013' },
            'Kalayaan': { barangays: ['Longos', 'San Antonio', 'San Juan'], zipCode: '4015' },
            'Liliw': { barangays: ['Bagong Anyo', 'Bayate', 'Bongkol', 'Bubukal', 'Cabuyao', 'Calumpang', 'Culoy', 'Dagatan', 'Daniw', 'Dita', 'Ibabang Palina', 'Ibabang San Roque', 'Ibabang Sungi', 'Ibabang Taykin', 'Ilayang Palina', 'Ilayang San Roque', 'Ilayang Sungi', 'Ilayang Taykin', 'Kanlurang Bukal', 'Laguan', 'Luquin', 'Malabo-Kalantukan', 'Masikap', 'Maslun', 'Mojon', 'Novaliches', 'Oples', 'Pag-asa', 'Palayan', 'Rizal', 'San Isidro', 'Silangang Bukal', 'Tuy-Baanan'], zipCode: '4004' },
            'Los Baños': { barangays: ['Anos', 'Bagong Silang', 'Bambang', 'Batong Malake', 'Baybayin', 'Bayog', 'Lalakay', 'Maahas', 'Malinta', 'Mayondon', 'Putho Tuntungin', 'San Antonio', 'Tadlak', 'Timugan'], zipCode: '4030' },
            'Luisiana': { barangays: ['Barangay Zone I', 'Barangay Zone II', 'Barangay Zone III', 'Barangay Zone IV', 'Barangay Zone V', 'Barangay Zone VI', 'Barangay Zone VII', 'Barangay Zone VIII', 'De La Paz', 'San Antonio', 'San Buenaventura', 'San Diego', 'San Isidro', 'San Jose', 'San Juan', 'San Luis', 'San Pablo', 'San Pedro', 'San Rafael', 'San Roque', 'San Salvador', 'Santo Domingo', 'Santo Tomas'], zipCode: '4032' },
            'Lumban': { barangays: ['Bagong Silang', 'Balimbingan', 'Balubad', 'Caliraya', 'Concepcion', 'Lewin', 'Maracta', 'Maytalang I', 'Maytalang II', 'Primera Parang', 'Primera Pulo', 'Salac', 'Santo Niño', 'Segunda Parang', 'Segunda Pulo', 'Wawa'], zipCode: '4014' },
            'Mabitac': { barangays: ['Amuyong', 'Bayanihan', 'Lambac', 'Libis ng Nayon', 'Lucong', 'Maligaya', 'Masikap', 'Matalatala', 'Nanguma', 'Numero', 'Paagahan', 'Pag-asa', 'San Antonio', 'San Miguel', 'Sinagtala'], zipCode: '4020' },
            'Magdalena': { barangays: ['Alipit', 'Baanan', 'Balanac', 'Bucal', 'Buenavista', 'Bungkol', 'Buo', 'Burlungan', 'Cigaras', 'Halayhayin', 'Ibabang Atingay', 'Ibabang Butnong', 'Ilayang Atingay', 'Ilayang Butnong', 'Ilog', 'Malaking Ambling', 'Malinao', 'Maravilla', 'Munting Ambling', 'Poblacion', 'Sabang', 'Salasad', 'Tanawan', 'Tipunan'], zipCode: '4007' },
            'Majayjay': { barangays: ['Amonoy', 'Bakia', 'Balanac', 'Balayong', 'Banilad', 'Banti', 'Bitaoy', 'Botocan', 'Bukal', 'Burgos', 'Burol', 'Coralao', 'Gagalot', 'Ibabang Banga', 'Ibabang Bayucain', 'Ilayang Banga', 'Ilayang Bayucain', 'Isabang', 'Malinao', 'May-it', 'Munting Kawayan', 'Olla', 'Oobi', 'Origuel', 'Panalaban', 'Pangil', 'Panglan', 'Piit', 'Pook', 'Rizal', 'San Francisco', 'San Isidro', 'San Miguel', 'San Roque', 'Santa Catalina', 'Suba', 'Talortor', 'Tanawan', 'Taytay', 'Villa Nogales'], zipCode: '4005' },
            'Nagcarlan': { barangays: ['Abo', 'Alibungbungan', 'Alumbrado', 'Balayong', 'Bambang', 'Banago', 'Banca-Banca', 'Bangcuro', 'Balinacon', 'Balimbing', 'Banalo', 'Bucal', 'Buenavista', 'Buhanginan', 'Bukal', 'Bunga', 'Cabuyew', 'Calumpang', 'Kanluran Kabubuhayan', 'Kanluran Lazaan', 'Labangan', 'Lawaguin', 'Libtong', 'Loob', 'Malaya', 'Malinao', 'Manalongon', 'Mataas Na Lupa', 'Matalatala', 'Monte', 'Palayan', 'Palina', 'Sabang', 'San Francisco', 'Silangan Kabubuhayan', 'Silangan Lazaan', 'Sintones', 'Sulsuguin', 'Talahib', 'Taytay', 'Tipacan'], zipCode: '4002' },
            'Paete': { barangays: ['Bagumbayan', 'Banay-Banay', 'Banalo', 'Bangkusay', 'ErMigo', 'Ibaba del Norte', 'Ibaba del Sur', 'Ilaya del Norte', 'Ilaya del Sur', 'Maytoong', 'Quinale', 'Sierra'], zipCode: '4016' },
            'Pagsanjan': { barangays: ['Anibong', 'Barangay 1 (Poblacion)', 'Barangay 2 (Poblacion)', 'Barangay 3 (Poblacion)', 'Barangay 4 (Poblacion)', 'Barangay 5 (Poblacion)', 'Barangay 6 (Poblacion)', 'Barangay 7 (Poblacion)', 'Barangay 8 (Poblacion)', 'Biñan', 'Cabanbanan', 'Calusiche', 'Dingin', 'Lambac', 'Magdapio', 'Maulawin', 'Pinagsanjan', 'Sampaloc', 'San Isidro'], zipCode: '4008' },
            'Pakil': { barangays: ['Baño', 'Burgos', 'Casa Real', 'Casinsin', 'Dorado', 'Gonzales', 'Kabulusan', 'Matikiw', 'Rizal', 'San Diego', 'Santo Angel', 'Sapang', 'Sulibato'], zipCode: '4017' },
            'Pangil': { barangays: ['Balian', 'Dambo', 'Galalan', 'Isla', 'Natalac', 'San Jose', 'Sulib', 'Poblacion'], zipCode: '4018' },
            'Pila': { barangays: ['Aplaya', 'Bagong Pook', 'Bukal', 'Bulilan', 'Concepcion', 'Labuin', 'Linga', 'Masico', 'Moog', 'Pansol', 'Pinagbayanan', 'San Antonio', 'San Miguel', 'Santa Clara', 'Sinalhan', 'Tubuan', 'Uguis'], zipCode: '4010' },
            'Rizal': { barangays: ['Antipolo', 'East Poblacion', 'Entablado', 'Laguan', 'Paule 1', 'Paule 2', 'Pook', 'Tala', 'Talaga', 'Tuy', 'West Poblacion'], zipCode: '4003' },
            'San Pablo': { barangays: ['Bagong Bayan II-A', 'Bagong Pook VI-C', 'Barangay I-A', 'Barangay I-B', 'Barangay II-A', 'Barangay II-B', 'Barangay II-C', 'Barangay II-D', 'Barangay II-E', 'Barangay II-F', 'Barangay III-A', 'Barangay III-B', 'Barangay III-C', 'Barangay III-D', 'Barangay III-E', 'Barangay III-F', 'Barangay IV-A', 'Barangay IV-B', 'Barangay IV-C', 'Barangay IV-D', 'Barangay IV-E', 'Barangay V-A', 'Barangay V-B', 'Barangay V-C', 'Barangay V-D', 'Barangay VI-A', 'Barangay VI-B', 'Barangay VI-C', 'Barangay VI-D', 'Barangay VI-E', 'Barangay VII-A', 'Barangay VII-B', 'Barangay VII-C', 'Barangay VII-D', 'Barangay VII-E', 'Atisan', 'Bautista', 'Concepcion', 'Del Remedio', 'Dolores', 'San Antonio 1', 'San Antonio 2', 'San Bartolome', 'San Buenaventura', 'San Crispin', 'San Diego', 'San Francisco', 'San Gabriel', 'San Gregorio', 'San Ignacio', 'San Isidro', 'San Joaquin', 'San Jose', 'San Juan', 'San Lucas 1', 'San Lucas 2', 'San Luis', 'San Marcos', 'San Mateo', 'San Miguel', 'San Nicolas', 'San Pedro', 'San Rafael', 'San Roque', 'San Vicente', 'Santiago I', 'Santiago II', 'Santisimo Rosario', 'Santa Ana', 'Santa Catalina', 'Santa Cruz', 'Santa Elena', 'Santa Felomina', 'Santa Isabel', 'Santa Maria', 'Santa Maria Magdalena', 'Santa Monica', 'Santa Veronica', 'Santo Angel', 'Santo Cristo', 'Santo Niño', 'Soledad'], zipCode: '4000' },
            'San Pedro': { barangays: ['Bagong Silang', 'Calendola', 'Chrysanthemum', 'Cuyab', 'Estrella', 'Fatima', 'G.S.I.S.', 'Landayan', 'Langgam', 'Laram', 'Magsaysay', 'Narra', 'Nueva', 'Pacita 1', 'Pacita 2', 'Poblacion', 'Riverside', 'Rosario', 'Sampaguita Village', 'San Antonio', 'San Lorenzo Ruiz', 'San Roque', 'San Vicente', 'Santo Niño', 'United Bayanihan', 'United Better Living'], zipCode: '4023' },
            'Santa Cruz': { barangays: ['Alipit', 'Bagumbayan', 'Bubukal', 'Calios', 'Duhat', 'Gatid', 'Jasaan', 'Labuin', 'Malinao', 'Oogong', 'Pagsawitan', 'Palahanan Primero', 'Palahanan Segundo', 'Poblacion Uno', 'Poblacion Dos', 'Poblacion Tres', 'Poblacion Cuatro', 'Poblacion Cinco', 'Poblacion Seis', 'Poblacion Siyete', 'Poblacion Ocho', 'San Jose', 'Santol', 'Santo Angel Central', 'Santo Angel Norte', 'Santo Angel Sur'], zipCode: '4009' },
            'Santa Maria': { barangays: ['Adia', 'Bagong Pook', 'Baguio', 'Balele', 'Bubukal', 'Cabooan', 'Calangay', 'Camban', 'Coralan', 'Curare', 'Jalalon', 'Jose Laurel, Sr.', 'Kayhakat', 'Macasipac', 'Manggahan', 'Matala', 'Mendez', 'Parang Ng Buho', 'Barangay 1 (Poblacion)', 'Barangay 2 (Poblacion)', 'Barangay 3 (Poblacion)', 'Barangay 4 (Poblacion)', 'Santiago', 'Talangka'], zipCode: '4022' },
            'Santa Rosa': { barangays: ['Aplaya', 'Balibago', 'Caingin', 'Dila', 'Dita', 'Don Jose', 'Ibaba', 'Kanluran', 'Labas', 'Macabling', 'Malitlit', 'Malusak', 'Market Area', 'Pook', 'Pulong Santa Cruz', 'Santo Domingo', 'Sinalhan'], zipCode: '4026' },
            'Siniloan': { barangays: ['Acevida', 'Bagong Pag-asa', 'Bagumbarangay', 'Buhay', 'Gen. Luna', 'Halayhayin', 'Mendiola', 'Kapatalan', 'Laguio', 'Liwayway', 'Llavac', 'Pandeño', 'Poblacion', 'Salubungan', 'Wawa'], zipCode: '4019' },
            'Victoria': { barangays: ['Banca-Banca', 'Daniw', 'Masapang', 'Nanhaya', 'Pagalangan', 'San Benito', 'San Felix', 'San Roque'], zipCode: '4011' }
        },
        'Cavite': {
    'Cavite City': { 
        barangays: [
            'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5', 
            'Barangay 6', 'Barangay 7', 'Barangay 8', 'Barangay 9', 'Barangay 10', 
            'Barangay 11', 'Barangay 12', 'Barangay 13', 'Barangay 14', 'Barangay 15'
        ], 
        zipCode: '4100' 
    },
    'Bacoor': { 
        barangays: [
            'Alima', 'Aniban I', 'Aniban II', 'Aniban III', 'Aniban IV', 
            'Aniban V', 'Banalo', 'Bayanan', 'Camposanto', 'Daang Bukid', 
            'Digman', 'Dulong Bayan', 'Habay I', 'Habay II', 'Kaingin', 
            'Maliksi I', 'Maliksi II', 'Maliksi III', 'Mambog I', 'Mambog II', 
            'Mambog III', 'Mambog IV', 'Mambog V', 'Molino I', 'Molino II', 
            'Molino III', 'Molino IV', 'Molino V', 'Molino VI', 'Molino VII', 
            'Niog I', 'Niog II', 'Niog III', 'P.F. Espiritu I', 'P.F. Espiritu II', 
            'P.F. Espiritu III', 'Panapaan I', 'Panapaan II', 'Panapaan III', 
            'Panapaan IV', 'Panapaan V', 'Panapaan VI', 'Panapaan VII', 
            'Panapaan VIII', 'Queens Row Central', 'Queens Row East', 
            'Queens Row West', 'Real I', 'Real II', 'Salinas I', 'Salinas II', 
            'Salinas III', 'Salinas IV', 'San Nicolas I', 'San Nicolas II', 
            'San Nicolas III', 'Sineguelasan', 'Tabing Dagat', 'Talaba I', 
            'Talaba II', 'Talaba III', 'Talaba IV', 'Talaba V', 'Talaba VI', 
            'Talaba VII', 'Zapote I', 'Zapote II', 'Zapote III', 'Zapote IV', 
            'Zapote V'
        ], 
        zipCode: '4102' 
    },
    'Imus': { 
        barangays: [
            'Alapan I-A', 'Alapan I-B', 'Alapan I-C', 'Alapan II-A', 'Alapan II-B', 
            'Anabu I-A', 'Anabu I-B', 'Anabu I-C', 'Anabu I-D', 'Anabu I-E', 
            'Anabu I-F', 'Anabu I-G', 'Anabu II-A', 'Anabu II-B', 'Anabu II-C', 
            'Anabu II-D', 'Anabu II-E', 'Anabu II-F', 'Bayan Luma I', 'Bayan Luma II', 
            'Bayan Luma III', 'Bayan Luma IV', 'Bayan Luma V', 'Bayan Luma VI', 
            'Bayan Luma VII', 'Bayan Luma VIII', 'Bayan Luma IX', 'Bucandala I', 
            'Bucandala II', 'Bucandala III', 'Bucandala IV', 'Bucandala V', 
            'Carsadang Bago I', 'Carsadang Bago II', 'Magdalo', 'Maharlika', 
            'Malagasang I-A', 'Malagasang I-B', 'Malagasang I-C', 'Malagasang I-D', 
            'Malagasang I-E', 'Malagasang I-F', 'Malagasang I-G', 'Malagasang II-A', 
            'Malagasang II-B', 'Malagasang II-C', 'Malagasang II-D', 'Malagasang II-E', 
            'Malagasang II-F', 'Malagasang II-G', 'Mariano Espeleta I', 'Mariano Espeleta II', 
            'Mariano Espeleta III', 'Medicion I-A', 'Medicion I-B', 'Medicion I-C', 
            'Medicion I-D', 'Medicion II-A', 'Medicion II-B', 'Medicion II-C', 
            'Medicion II-D', 'Medicion II-E', 'Medicion II-F', 'Pag-asa I', 
            'Pag-asa II', 'Pag-asa III', 'Palico I', 'Palico II', 'Palico III', 
            'Palico IV', 'Pasong Buaya I', 'Pasong Buaya II', 'Poblacion I-A', 
            'Poblacion I-B', 'Poblacion I-C', 'Poblacion II-A', 'Poblacion II-B', 
            'Poblacion III-A', 'Poblacion III-B', 'Poblacion IV-A', 'Poblacion IV-B', 
            'Tanzang Luma I', 'Tanzang Luma II', 'Tanzang Luma III', 'Tanzang Luma IV', 
            'Tanzang Luma V', 'Tanzang Luma VI'
        ], 
        zipCode: '4103' 
    },
    'Tagaytay': { 
        barangays: [
            'Asisan', 'Bagong Tubig', 'Calabuso', 'Dapdap East', 'Dapdap West', 
            'Francisco', 'Guinhawa North', 'Guinhawa South', 'Iruhin East', 
            'Iruhin South', 'Iruhin West', 'Kaybagal Central', 'Kaybagal North', 
            'Kaybagal South', 'Mag-Asawang Ilat', 'Mahabang Kahoy', 'Maitim 2nd Central', 
            'Maitim 2nd East', 'Maitim 2nd West', 'Mendez Crossing East', 
            'Mendez Crossing West', 'Neogan', 'Patutong Malaki North', 
            'Patutong Malaki South', 'Sambong', 'San Jose', 'Silang Junction North', 
            'Silang Junction South', 'Sungay East', 'Sungay West', 'Tolentino East', 
            'Tolentino West', 'Zambal'
        ], 
        zipCode: '4120' 
    },
    'Dasmariñas': { 
        barangays: [
            'Burol', 'Datu Esmael', 'Emmanuel Bergado I', 'Emmanuel Bergado II', 
            'Fatima I', 'Fatima II', 'Fatima III', 'Langkaan I', 'Langkaan II', 
            'Luzviminda I', 'Luzviminda II', 'Paliparan I', 'Paliparan II', 
            'Paliparan III', 'Sabang', 'Salawag', 'Salitran I', 'Salitran II', 
            'Salitran III', 'Salitran IV', 'Sampaloc I', 'Sampaloc II', 
            'Sampaloc III', 'Sampaloc IV', 'Sampaloc V', 'San Agustin I', 
            'San Agustin II', 'San Agustin III', 'San Andres I', 'San Andres II', 
            'San Antonio de Padua I', 'San Antonio de Padua II', 'San Esteban', 
            'San Francisco I', 'San Francisco II', 'San Isidro Labrador I', 
            'San Isidro Labrador II', 'San Jose', 'San Juan', 'San Lorenzo Ruiz I', 
            'San Lorenzo Ruiz II', 'San Luis I', 'San Luis II', 'San Manuel I', 
            'San Manuel II', 'San Mateo', 'San Miguel I', 'San Miguel II', 
            'San Nicolas I', 'San Nicolas II', 'San Roque', 'San Simon', 
            'Santa Cristina I', 'Santa Cristina II', 'Santa Cruz I', 'Santa Cruz II', 
            'Santa Fe', 'Santa Lucia', 'Santa Maria', 'Santo Cristo', 
            'Santo Niño I', 'Santo Niño II', 'Victoria Reyes', 'Zone I', 
            'Zone II', 'Zone III', 'Zone IV'
        ], 
        zipCode: '4114' 
    },
    'General Trias': { 
        barangays: [
            'Alingaro', 'Bacao', 'Governor Ferrer', 'Javalera', 'Manggahan', 
            'Navarro', 'Panungyanan', 'Pasong Camachile', 'Pasong Kawayan I', 
            'Pasong Kawayan II', 'Pinagtipunan', 'San Francisco', 'San Juan I', 
            'San Juan II', 'Santa Clara', 'Santiago', 'Tapia', 'Tejero'
        ], 
        zipCode: '4107' 
    },
    'Trece Martires': { 
        barangays: [
            'Aguedo', 'Alvarez', 'Bacon', 'Baguio', 'Barangay I', 
            'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 
            'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 
            'Barangay X', 'Barangay XI', 'Barangay XII', 'Conchu', 
            'De Ocampo', 'Gregorio', 'Inocencio', 'Lallana', 'Lapidario', 
            'Luciano', 'Osorio', 'Perez', 'San Agustin'
        ], 
        zipCode: '4109' 
    },
    'General Mariano Alvarez': { 
        barangays: [
            'Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 
            'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 
            'Barangay IX', 'Barangay X', 'Barangay XI', 'Barangay XII', 
            'Barangay XIII', 'Barangay XIV', 'Barangay XV', 'Barangay XVI', 
            'Barangay XVII', 'Barangay XVIII', 'Barangay XIX', 'Barangay XX', 
            'Barangay XXI', 'Barangay XXII', 'Barangay XXIII', 'Barangay XXIV', 
            'Barangay XXV', 'Barangay XXVI', 'Barangay XXVII'
        ], 
        zipCode: '4117' 
    },
    'Silang': { 
        barangays: [
            'Acacia', 'Adlas', 'Anahaw I', 'Anahaw II', 'Balite I', 
            'Balite II', 'Balubad', 'Banaba', 'Barangay I', 'Barangay II', 
            'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 
            'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 
            'Barangay XI', 'Barangay XII', 'Batas', 'Biga I', 'Biga II', 
            'Biluso', 'Bucal', 'Buho', 'Bulihan', 'Cabangaan', 'Carmen', 
            'Hoyo', 'Iba', 'Inchican', 'Ipil I', 'Ipil II', 'Kalubkob', 
            'Kaong', 'Lalaan I', 'Lalaan II', 'Litlit', 'Lucsuhin', 
            'Lumil', 'Maguyam', 'Malabag', 'Mataas Na Burol', 'Munting Ilog', 
            'Narra I', 'Narra II', 'Narra III', 'Paligawan', 'Pasong Langka', 
            'Pooc I', 'Pooc II', 'Pulong Bunga', 'Pulong Saging', 'Puting Kahoy', 
            'Sabutan', 'San Miguel I', 'San Miguel II', 'San Vicente I', 
            'San Vicente II', 'Santol', 'Tartaria', 'Tibig', 'Tolentino East', 
            'Tolentino West', 'Tubuan I', 'Tubuan II', 'Tubuan III', 'Ulango', 
            'Yakal'
        ], 
        zipCode: '4118' 
    },
    'Kawit': { 
        barangays: [
            'Balsahan-Bisita', 'Batong Dalig', 'Binakayan', 'Congbalay', 'Gahak', 'Kaingen', 'Magdalo', 'Manggahan', 'Marulas', 
            'Panamitan', 'Poblacion', 'Pulvorista', 'Samala', 'San Sebastian', 
            'Santa Isabel', 'Tabon I', 'Tabon II', 'Tabon III', 'Toclong', 
            'Tramo', 'Wakas I', 'Wakas II'
        ], 
        zipCode: '4104' 
    },
    'Noveleta': { 
        barangays: [
            'Magdiwang', 'Poblacion', 'San Antonio I', 'San Antonio II', 
            'San Jose I', 'San Jose II', 'San Juan I', 'San Juan II', 
            'San Rafael I', 'San Rafael II', 'San Rafael III', 'San Rafael IV', 
            'Santa Rosa I', 'Santa Rosa II'
        ], 
        zipCode: '4105' 
    },
    'Rosario': { 
        barangays: [
            'Bagbag I', 'Bagbag II', 'Kanluran', 'Ligtong I', 'Ligtong II', 
            'Ligtong III', 'Ligtong IV', 'Muzon I', 'Muzon II', 'Poblacion', 
            'Sapa I', 'Sapa II', 'Sapa III', 'Sapa IV', 'Silangan I', 
            'Silangan II', 'Tejeros', 'Wawa I', 'Wawa II', 'Wawa III'
        ], 
        zipCode: '4106' 
    },
    'Tanza': { 
        barangays: [
            'Amaya I', 'Amaya II', 'Amaya III', 'Amaya IV', 'Amaya V', 
            'Amaya VI', 'Amaya VII', 'Bagtas', 'Barangay I', 'Barangay II', 
            'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 
            'Barangay VII', 'Barangay VIII', 'Biga', 'Biwas', 'Bucal', 
            'Bunga', 'Calibuyo', 'Capipisa', 'Daang Amaya I', 'Daang Amaya II', 
            'Daang Amaya III', 'Halayhay', 'Julugan I', 'Julugan II', 
            'Julugan III', 'Julugan IV', 'Julugan V', 'Julugan VI', 
            'Julugan VII', 'Julugan VIII', 'Lambingan', 'Mulawin', 
            'Paradahan I', 'Paradahan II', 'Punta I', 'Punta II', 
            'Sahud Ulan', 'Sanja Mayor', 'Santol', 'Tanauan', 'Tres Cruses', 
            'Zapote'
        ], 
        zipCode: '4108' 
    },
    'Naic': { 
        barangays: [
            'Balsahan', 'Bucana Malaki', 'Bucana Sasahan', 'Cabagbag', 
            'Calubcob', 'Capt. C. Nazareno', 'Gomez', 'Halang', 'Humbac', 
            'Ibayo Estacion', 'Ibayo Silangan', 'Kanluran', 'Labac', 
            'Latoria', 'Mabolo', 'Makina', 'Malainen Bago', 'Malainen Luma', 
            'Molino', 'Munting Mapino', 'Muzon', 'Palangue Central', 
            'Palangue I', 'Palangue II', 'Palangue III', 'Poblacion', 
            'Sabang', 'San Roque', 'Santulan', 'Sapa', 'Timalan Balsahan', 
            'Timalan Concepcion'
        ], 
        zipCode: '4110' 
    },
    'Maragondon': { 
        barangays: [
            'Bucal I', 'Bucal II', 'Bucal III', 'Bucal IV', 'Caingin', 
            'Garita I', 'Garita II', 'Mabato', 'Pantihan I', 'Pantihan II', 
            'Pantihan III', 'Pantihan IV', 'Patungan', 'Pinagsanhan I', 
            'Pinagsanhan II', 'Poblacion I', 'Poblacion II', 'Sapang I', 
            'Sapang II', 'Sapang III', 'Talipusngo', 'Tulay Kanluran', 
            'Tulay Silangan'
        ], 
        zipCode: '4112' 
    },
    'Magallanes': { 
        barangays: [
            'Bendita I', 'Bendita II', 'Bendita III', 'Bucal I', 'Bucal II', 
            'Bucal III', 'Bucal IV', 'Bucal V', 'Bucal VI', 'Bucal VII', 
            'Bucal VIII', 'Bucal IX', 'Bucal X', 'Bucal XI', 'Bucal XII', 
            'Bucal XIII', 'Bucal XIV', 'Bucal XV', 'Bucal XVI', 'Bucal XVII', 
            'Bucal XVIII', 'Bucal XIX', 'Bucal XX', 'Bucal XXI', 'Bucal XXII', 
            'Bucal XXIII', 'Bucal XXIV', 'Bucal XXV', 'Bucal XXVI', 'Bucal XXVII', 
            'Bucal XXVIII', 'Bucal XXIX', 'Bucal XXX', 'Bucal XXXI', 'Bucal XXXII', 
            'Bucal XXXIII', 'Bucal XXXIV', 'Bucal XXXV', 'Bucal XXXVI', 'Bucal XXXVII', 
            'Bucal XXXVIII', 'Bucal XXXIX', 'Bucal XL', 'Bucal XLI', 'Bucal XLII', 
            'Bucal XLIII', 'Bucal XLIV', 'Bucal XLV', 'Bucal XLVI', 'Bucal XLVII', 
            'Bucal XLVIII', 'Bucal XLIX', 'Bucal L', 'Bucal LI', 'Bucal LII', 
            'Bucal LIII', 'Bucal LIV', 'Bucal LV', 'Bucal LVI', 'Bucal LVII', 
            'Bucal LVIII', 'Bucal LIX', 'Bucal LX', 'Bucal LXI', 'Bucal LXII', 
            'Bucal LXIII', 'Bucal LXIV', 'Bucal LXV', 'Bucal LXVI', 'Bucal LXVII', 
            'Bucal LXVIII', 'Bucal LXIX', 'Bucal LXX', 'Bucal LXXI', 'Bucal LXXII', 
            'Bucal LXXIII', 'Bucal LXXIV', 'Bucal LXXV', 'Bucal LXXVI', 'Bucal LXXVII', 
            'Bucal LXXVIII', 'Bucal LXXIX', 'Bucal LXXX', 'Bucal LXXXI', 'Bucal LXXXII', 
            'Bucal LXXXIII', 'Bucal LXXXIV', 'Bucal LXXXV', 'Bucal LXXXVI', 'Bucal LXXXVII', 
            'Bucal LXXXVIII', 'Bucal LXXXIX', 'Bucal XC', 'Bucal XCI', 'Bucal XCII', 
            'Bucal XCIII', 'Bucal XCIV', 'Bucal XCV', 'Bucal XCVI', 'Bucal XCVII', 
            'Bucal XCVIII', 'Bucal XCIX', 'Bucal C', 'Bucal CI', 'Bucal CII', 
            'Bucal CIII', 'Bucal CIV', 'Bucal CV', 'Bucal CVI', 'Bucal CVII', 
            'Bucal CVIII', 'Bucal CIX', 'Bucal CX', 'Bucal CXI', 'Bucal CXII', 
            'Bucal CXIII', 'Bucal CXIV', 'Bucal CXV', 'Bucal CXVI', 'Bucal CXVII', 
            'Bucal CXVIII', 'Bucal CXIX', 'Bucal CXX', 'Bucal CXXI', 'Bucal CXXII', 
            'Bucal CXXIII', 'Bucal CXXIV', 'Bucal CXXV', 'Bucal CXXVI', 'Bucal CXXVII', 
            'Bucal CXXVIII', 'Bucal CXXIX', 'Bucal CXXX', 'Bucal CXXXI', 'Bucal CXXXII', 
            'Bucal CXXXIII', 'Bucal CXXXIV', 'Bucal CXXXV', 'Bucal CXXXVI', 'Bucal CXXXVII', 
            'Bucal CXXXVIII', 'Bucal CXXXIX', 'Bucal CXL', 'Bucal CXLI', 'Bucal CXLII', 
            'Bucal CXLIII', 'Bucal CXLIV', 'Bucal CXLV', 'Bucal CXLVI', 'Bucal CXLVII', 
            'Bucal CXLVIII', 'Bucal CXLIX', 'Bucal CL', 'Bucal CLI', 'Bucal CLII', 
            'Bucal CLIII', 'Bucal CLIV', 'Bucal CLV', 'Bucal CLVI', 'Bucal CLVII', 
            'Bucal CLVIII', 'Bucal CLIX', 'Bucal CLX', 'Bucal CLXI', 'Bucal CLXII', 
            'Bucal CLXIII', 'Bucal CLXIV', 'Bucal CLXV', 'Bucal CLXVI', 'Bucal CLXVII', 
            'Bucal CLXVIII', 'Bucal CLXIX', 'Bucal CLXX', 'Bucal CLXXI', 'Bucal CLXXII', 
            'Bucal CLXXIII', 'Bucal CLXXIV', 'Bucal CLXXV', 'Bucal CLXXVI', 'Bucal CLXXVII', 
            'Bucal CLXXVIII', 'Bucal CLXXIX', 'Bucal CLXXX', 'Bucal CLXXXI', 'Bucal CLXXXII', 
            'Bucal CLXXXIII', 'Bucal CLXXXIV', 'Bucal CLXXXV', 'Bucal CLXXXVI', 'Bucal CLXXXVII', 
            'Bucal CLXXXVIII', 'Bucal CLXXXIX', 'Bucal CXC', 'Bucal CXCI', 'Bucal CXCII', 
            'Bucal CXCIII', 'Bucal CXCIV', 'Bucal CXCV', 'Bucal CXCVI', 'Bucal CXCVII', 
            'Bucal CXCVIII', 'Bucal CXCIX', 'Bucal CC'
        ], 
        zipCode: '4113' 
        },
        'Ternate': { 
            barangays: [
                'Bucana', 'Poblacion I', 'Poblacion II', 'San Jose', 'San Juan I', 
                'San Juan II', 'Sapang I', 'Sapang II'
            ], 
            zipCode: '4111' 
        },
        'Amadeo': { 
            barangays: [
                'Banaybanay', 'Bucal', 'Dagatan', 'Halang', 'Loma', 'Maitim I', 
                'Maitim II', 'Minantok', 'Poblacion', 'Salaban', 'Tamacan'
            ], 
            zipCode: '4119' 
        },
        'Indang': { 
            barangays: [
                'Alulod', 'Banaba Cerca', 'Banaba Lejos', 'Bancod', 'Buna Cerca', 
                'Buna Lejos', 'Calumpang Cerca', 'Calumpang Lejos', 'Carasuchi', 
                'Daine', 'Guyam Malaki', 'Guyam Munti', 'Harasan', 'Kayquit', 
                'Kaysuyo', 'Kaytambog', 'Limbon', 'Lumampong', 'Mahabang Kahoy Cerca', 
            ],
            zipCode: '4122'

        },
        },
        'Batangas': {
    'Batangas City': {
        barangays: ['Alangilan', 'Balagtas', 'Balete', 'Bankal', 'Bisita', 'Bunot', 'Calicanto', 'Concepcion', 'Dalig', 'Dulangan', 'Kumintang Ilaya', 'Kumintang Ibaba', 'Laiya', 'Malabanan', 'Mataas Na Lupa', 'Pallocan', 'Pila', 'Pinamucan', 'Sampaguita', 'San Agustin', 'San Isidro', 'San Jose Sico', 'San Miguel', 'San Pedro', 'Santa Clara', 'Santa Rita', 'Santo Domingo', 'Santo Niño', 'Simlong', 'Sorosoro', 'Tabangao', 'Talahib', 'Talahib Pandayan'],
        zipCode: '4200'
    },
    'Lipa City': {
        barangays: ['Balsa', 'Balete', 'Barandal', 'Balintawak', 'Bunagan', 'Gulod Malaki', 'Gulod Labac', 'Kapatalan', 'Marawoy', 'Mataas Na Lupa', 'Pob. I', 'Pob. II', 'Pob. III', 'Pob. IV', 'Pob. V', 'Pob. VI', 'Pob. VII', 'Pob. VIII', 'Pob. IX', 'Pob. X', 'Pob. XI', 'Pob. XII', 'San Antonio', 'San Sebastian', 'Santo Niño', 'Sabang', 'Sapac', 'Sico', 'Tambo', 'Tangob'],
        zipCode: '4217'
    },
    'Tanauan City': {
        barangays: ['Altura Bata', 'Altura Matanda', 'Altura South', 'Ambulong', 'Banadero', 'Bagbag', 'Balele', 'Banjo East', 'Banjo West', 'Bilog-bilog', 'Boot', 'Cale', 'Darasa', 'Pagaspas', 'Gonzales', 'Hidalgo', 'Janopol', 'Janopol Oriental', 'Laurel', 'Luyos', 'Mabini', 'Malaking Pulo', 'Maria Paz', 'Maugat', 'Montaña', 'Natatas', 'Pantay Bata', 'Pantay Matanda', 'Poblacion Barangay 1', 'Poblacion Barangay 2', 'Poblacion Barangay 3', 'Poblacion Barangay 4', 'Poblacion Barangay 5', 'Poblacion Barangay 6', 'Poblacion Barangay 7', 'Sala', 'Sambat', 'San Jose', 'Santol', 'Santor', 'Sulpoc', 'Suplang', 'Talaga', 'Tinurik', 'Trapiche', 'Ulango', 'Wawa'],
        zipCode: '4232'
    },
    'Nasugbu': {
        barangays: ['Aga', 'Balaytigui', 'Banilad', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5', 'Barangay 6', 'Barangay 7', 'Barangay 8', 'Barangay 9', 'Barangay 10', 'Barangay 11', 'Barangay 12', 'Bilaran', 'Bucana', 'Bulihan', 'Calayo', 'Catandaan', 'Kaylaway', 'Kayrilaw', 'Cogunan', 'Dayap', 'Latag', 'Looc', 'Lumbangan', 'Malapad Na Bato', 'Mataas Na Pulo', 'Maulo', 'Munting Indang', 'Natipuan', 'Pantalan', 'Papaya', 'Putat', 'Reparo', 'Tadlac', 'Tumalim', 'Utod', 'Wawa'],
        zipCode: '4231'
    },
    'Bauan': {
        barangays: ['Alagao', 'Aplaya', 'As-Is', 'Bagong Silang', 'Baguilawa', 'Balayong', 'Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Bolo', 'Colvo', 'Cupang', 'Durungao', 'Gulibay', 'Inicbulan', 'Locloc', 'Magalang-Galang', 'Malindig', 'Manalupong', 'Manghinao', 'New Danglayan', 'Orense', 'Pitugo', 'Rizal', 'Sampaguita', 'San Andres', 'San Miguel', 'Santa Maria', 'Santo Domingo', 'Sinala'],
        zipCode: '4201'
    },
    'Calaca': {
        barangays: ['Bacan', 'Balimbing', 'Bambang', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Batangas', 'Bigla', 'Bucal', 'Castillo', 'Dacanlao', 'Gulod', 'Lumbang Calzada', 'Lumbang Na Bata', 'Lumbang Na Matanda', 'Makina', 'Matipok', 'Munting Coral', 'Niyugan', 'Pantay', 'Puting Bato West', 'Puting Bato East', 'Salong', 'San Rafael', 'Talas', 'Timbain'],
        zipCode: '4212'
    },
    'Calatagan': {
        barangays: ['Baha', 'Balibago', 'Balitoc', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Bigaa', 'Bucal', 'Carlosa', 'Carretunan', 'Encarnacion', 'Gulod', 'Hukay', 'Lucsuhin', 'Luya', 'Paraiso', 'Quilitisan', 'Real', 'Sambungan', 'Santa Ana', 'Talibayog', 'Talusan', 'Tanagan'],
        zipCode: '4215'
    },
    'Cuenca': {
        barangays: ['Balagbag', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5', 'Barangay 6', 'Barangay 7', 'Bungahan', 'Calumayin', 'Dalipit East', 'Dalipit West', 'Dita', 'Don Juan', 'Emmanuel', 'Ibabao', 'Labac', 'Pinagkaisahan', 'San Felipe', 'San Isidro', 'Tikew'],
        zipCode: '4222'
    },
    'Ibaan': {
        barangays: ['Bago', 'Balanga', 'Bungahan', 'Calamias', 'Catandala', 'Coliat', 'Dayapan', 'Lapu-Lapu', 'Lucsuhin', 'Mabalor', 'Malainin', 'Matala', 'Munting-Tubig', 'Palindan', 'Panapan', 'Pangao', 'Poblacion', 'Quilo', 'Sabang', 'Salaban', 'San Agustin', 'Santo Niño', 'Talaibon', 'Tulay'],
        zipCode: '4230'
    },
    'Laurel': {
        barangays: ['As-Is', 'Balakilong', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5', 'Buso', 'Dayap', 'Gulod', 'J. Leviste', 'Molinete', 'Niyugan', 'Paliparan', 'San Gabriel', 'San Gregorio', 'Santa Maria', 'Ticub'],
        zipCode: '4221'
    },
    'Lemery': {
        barangays: ['Anak-Dagat', 'Arum', 'Ayusan', 'Bagong Pook', 'Bagong Sikat', 'Balanga', 'Bukal', 'Cahilan I', 'Cahilan II', 'Dayapan', 'Dita', 'Gulod', 'Lucky', 'Maguihan', 'Mahabang Dahilig', 'Mahayahay', 'Maigsing Dahilig', 'Maligaya', 'Malinis', 'Masalisi', 'Mataas Na Bayan', 'Matingain I', 'Matingain II', 'Mayasang', 'Niugan', 'Nonong Casto', 'Palanas', 'Payapa Ibaba', 'Payapa Ilaya', 'Rizal', 'Sambal Ibaba', 'Sambal Ilaya', 'San Isidro Ibaba', 'San Isidro Ilaya', 'Sangalang', 'Talaga', 'Tubigan', 'Tubuan', 'Wawa'],
        zipCode: '4209'
    },
    'Lian': {
        barangays: ['Bagong Pook', 'Balibago', 'Binubusan', 'Bungahan', 'Cumba', 'Humayingan', 'Kapito', 'Lumaniag', 'Luyahan', 'Malaruhatan', 'Matabungkay', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5', 'Barangay 6', 'Prenza', 'Puting-Kahoy', 'Sahing', 'Sampa', 'San Diego', 'Tabin', 'Talon'],
        zipCode: '4216'
    },
    'Lobo': {
        barangays: ['Apar', 'Balatbat', 'Balibago', 'Banalo', 'Biga', 'Bignay', 'Calo', 'Calumpit', 'Fabrica', 'Jaybanga', 'Lagadlarin', 'Mabilog Na Bundok', 'Malabrigo', 'Malalim Na Sanog', 'Malapad', 'Masaguitsit', 'Nagtaluntong', 'Nagtoctoc', 'Olo-olo', 'Pinaghawanan', 'San Miguel', 'San Nicolas', 'Sawang', 'Soloc', 'Tayuman', 'Poblacion'],
        zipCode: '4229'
    },
    'Mabini': {
        barangays: ['Anilao', 'Anilao Proper', 'Bagalangit', 'Bulacan', 'Calamias', 'Estrella', 'Gasang', 'Laurel', 'Ligaya', 'Mainaga', 'Mainit', 'Majuben', 'Malimatoc I', 'Malimatoc II', 'Nag-Iba', 'Pilahan', 'Poblacion', 'Pulang Lupa', 'Pulong Anahao', 'Pulong Balibaguhan', 'Pulong Niogan', 'Saguing', 'Sampaguita', 'San Francisco', 'San Jose', 'San Juan', 'San Teodoro', 'Santa Ana', 'Santa Mesa', 'Santo Niño', 'Santo Tomas', 'Solo', 'Talaga', 'Talaga Proper'],
        zipCode: '4202'
    },
    'Malvar': {
        barangays: ['Bagong Pook', 'Bilucao', 'Bulihan', 'San Gregorio', 'San Piro', 'San Piro', 'Santiago', 'Solis', 'Tinaagan', 'Poblacion'],
        zipCode: '4233'
    },
    'Mataasnakahoy': {
        barangays: ['Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5', 'Barangay 6', 'Barangay 7', 'Barangay 8', 'Barangay 9', 'Barangay 10', 'Barangay 11', 'Barangay 12', 'Barangay 13', 'Barangay 14', 'Barangay 15'],
        zipCode: '4223'
    },
    'Padre Garcia': {
        barangays: ['Banaba', 'Banaybanay', 'Bawi', 'Bukal', 'Castillo', 'Cawongan', 'Manggas', 'Maulawin', 'Pansol', 'Payapa', 'Poblacion', 'Quilo-quilo', 'San Felipe', 'San Miguel', 'Tamak', 'Tanga'],
        zipCode: '4224'
    },
    'Rosario': {
        barangays: ['Alupay', 'Antipolo', 'Bagong Pook', 'Balibago', 'Barangay 1', 'Barangay 2', 'Barangay 3', 'Barangay 4', 'Barangay 5', 'Barangay 6', 'Barangay 7', 'Barangay 8', 'Barangay 9', 'Barangay 10', 'Barangay 11', 'Barangay 12', 'Barangay 13', 'Barangay 14', 'Barangay 15', 'Barangay 16', 'Barangay 17', 'Barangay 18', 'Barangay 19', 'Barangay 20', 'Barangay 21', 'Barangay 22'],
    },
        'Rizal': {
        'Antipolo': { 
            barangays: ['Bagong Nayon', 'Cupang', 'Dalig', 'San Roque', 'San Isidro', 'San Jose', 'San Juan', 'San Luis', 'San Mateo', 'San Miguel', 'Santa Cruz', 'Santa Monica', 'Santo Niño', 'Wawa', 'Mambugan'], 
            zipCode: '1870' 
        },
        'Angono': { 
            barangays: ['Bagumbayan', 'San Isidro', 'San Roque', 'San Jose', 'San Juan', 'Santo Niño', 'San Miguel', 'Santa Cruz', 'Santa Monica', 'Balaw-Balaw', 'San Rafael', 'San Andres', 'San Felipe', 'San Antonio', 'San Pablo'], 
            zipCode: '1930' 
        },
        'Binangonan': { 
            barangays: ['Banlo', 'San Antonio', 'San Isidro', 'San Jose', 'San Juan', 'San Miguel', 'San Pablo', 'San Roque', 'Santo Niño', 'Santa Clara', 'Santa Maria', 'Sinala', 'Sapang', 'Tanza', 'Wawa'], 
            zipCode: '1940' 
        },
        'Cainta': { 
            barangays: ['Bayan', 'Manggahan', 'San Isidro', 'San Jose', 'San Juan', 'San Roque', 'Santo Domingo', 'Santa Lucia', 'Santa Rosa', 'Santo Niño', 'Sapang Maligaya', 'San Antonio', 'San Andres', 'San Felipe', 'San Miguel'], 
            zipCode: '1900' 
        },
        'Taytay': { 
            barangays: ['Bagumbayan', 'San Isidro', 'San Juan', 'San Miguel', 'San Roque', 'Santa Ana', 'Santa Cruz', 'Santa Maria', 'Santo Niño', 'Sapang Palay', 'San Antonio', 'San Felipe', 'San Jose', 'San Rafael', 'Wawa'], 
            zipCode: '1920' 
        },
        'Rodriguez (Montalban)': { 
            barangays: ['San Jose', 'San Isidro', 'San Rafael', 'San Roque', 'Burgos', 'Manggahan', 'Balite', 'Macabud', 'Puray', 'San Mateo', 'Sta. Elena', 'Sto. Niño', 'Rosario', 'Bagumbayan', 'San Juan'], 
            zipCode: '1860' 
        },
        'San Mateo': { 
            barangays: ['Guinayang', 'Dulong Bayan', 'Santa Ana', 'Burgos', 'Banaba', 'Ampid I', 'Ampid II', 'Malanday', 'Malinta', 'Sto. Niño', 'Sta. Cruz', 'San Rafael', 'San Jose', 'San Juan', 'San Roque'], 
            zipCode: '1850' 
        },
        'Baras': { 
            barangays: ['San Juan', 'San Jose', 'San Salvador', 'Santiago', 'San Miguel', 'San Roque', 'Sta. Lucia', 'Sta. Maria', 'Sto. Niño', 'Sta. Cruz', 'Rizal', 'Concepcion', 'Mabini', 'Evangelista', 'San Andres'], 
            zipCode: '1970' 
        },
        'Cardona': { 
            barangays: ['San Roque', 'Sta. Cruz', 'Sto. Niño', 'San Jose', 'San Juan', 'Dalig', 'Balibago', 'Boor', 'Lambac', 'Malanggam', 'Nagsulo', 'Patun-an', 'Salvacion', 'Sampad', 'Ticulio'], 
            zipCode: '1950' 
        },
        'Jalajala': { 
            barangays: ['Bagumbong', 'Bayugo', 'Second District', 'Third District', 'Fourth District', 'Fifth District', 'Lubo', 'Pagkalinawan', 'Palaypalay', 'Punta', 'Sipsipin', 'Special District', 'Suerte', 'Tayuman', 'Poblacion'], 
            zipCode: '1990' 
        },
        'Morong': { 
            barangays: ['San Jose', 'San Juan', 'San Pedro', 'Sto. Niño', 'Sta. Cruz', 'Bombongan', 'Canatalon', 'Lagundi', 'Maybancal', 'Sabang', 'San Guillermo', 'San Pedro', 'San Vicente', 'Tignoan', 'Tikway'], 
            zipCode: '1960' 
        },
        'Pililla': { 
            barangays: ['Bagumbayan', 'Halayhayin', 'Imatong', 'Malaya', 'Niugan', 'Poblacion', 'Quisao', 'San Antonio', 'San Jose', 'San Rafael', 'Sta. Cruz', 'Sto. Niño', 'Tanglaw', 'Tayuman', 'Wawa'], 
            zipCode: '1910' 
        },
        'Tanay': { 
            barangays: ['Sampaloc', 'San Andres', 'Sta. Ines', 'Sto. Niño', 'Tandang Kutyo', 'Tumana', 'Wawa', 'Cuyambay', 'Daraitan', 'Katipunan-Bayani', 'Kaybuto', 'Laiban', 'Mag-Ampon', 'Pinagkamaligan', 'San Isidro'], 
            zipCode: '1980' 
        },
        'Teresa': { 
            barangays: ['Bagumbayan', 'Dalig', 'San Gabriel', 'San Jose', 'San Juan', 'San Roque', 'Sta. Ana', 'Sta. Cruz', 'Sto. Domingo', 'Sto. Niño', 'Calumpang', 'Poblacion', 'Prinza', 'Pantay', 'San Fernando'], 
            zipCode: '1880' 
        },

        },
        },
        'Quezon': {
        'Lucena City': { 
            barangays: ['Bagumbayan', 'Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 'Barangay XI', 'Barangay XII', 'Barangay XIII', 'Barangay XIV'], 
            zipCode: '4301' 
        },
        'Tayabas': { 
            barangays: ['Alitao', 'Bagumbayan', 'Banaybanay', 'Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 'Barangay XI', 'Barangay XII'], 
            zipCode: '4327' 
        },
        'Sariaya': { 
            barangays: ['Bagumbayan', 'Balisong', 'Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 'Barangay XI', 'Barangay XII', 'Barangay XIII'], 
            zipCode: '4322' 
        },
        'Candelaria': { 
            barangays: ['Bagumbayan', 'Balungao', 'Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 'Barangay XI', 'Barangay XII', 'Barangay XIII'], 
            zipCode: '4323' 
        },
        'Lucban': { 
            barangays: ['Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 'Barangay XI', 'Barangay XII', 'Barangay XIII', 'Barangay XIV', 'Barangay XV'], 
            zipCode: '4328' 
        },
        'Gumaca': { 
            barangays: ['Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 'Barangay XI', 'Barangay XII', 'Barangay XIII', 'Barangay XIV', 'Barangay XV'], 
            zipCode: '4307' 
        },
        'Lopez': { 
            barangays: ['Bagacay', 'Banabahin', 'Burgos', 'Cabulihan', 'Cagacag', 'Calantipayan', 'Canda Ibaba', 'Canda Ilaya', 'Cogorin Ibaba', 'Cogorin Ilaya', 'Concepcion', 'Danao', 'Danlagan', 'Gomez', 'Guihay'], 
            zipCode: '4316' 
        },
        'Calauag': { 
            barangays: ['Bagong Silang', 'Balanacan', 'Balungay', 'Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 'Barangay XI', 'Barangay XII'], 
            zipCode: '4318' 
        },
        'Tiaong': { 
            barangays: ['Anastacia', 'Aquino', 'Ayusan', 'Balete', 'Barangay I', 'Barangay II', 'Barangay III', 'Barangay IV', 'Barangay V', 'Barangay VI', 'Barangay VII', 'Barangay VIII', 'Barangay IX', 'Barangay X', 'Barangay XI'], 
            zipCode: '4325' 
        },
        'Dolores': { 
            barangays: ['Bagong Anyo', 'Bayan', 'Bulakin I', 'Bulakin II', 'Bungoy', 'Cabatang', 'Dagatan', 'Kinabuhayan', 'Maligaya', 'Manggahan', 'Pinagdanlayan', 'Poblacion', 'Pulong Polilan', 'San Mateo', 'Santa Lucia'], 
            zipCode: '4326' 
        },
        'Unisan': { 
            barangays: ['Almacen', 'Balagtas', 'Balanacan', 'Bonifacio', 'Bulo', 'Cabulihan', 'Caigdal', 'F. De Jesus', 'General Luna', 'Kalilayan', 'Mabini', 'Mairok', 'Malvar', 'Maputat', 'Muliguin'], 
            zipCode: '4305' 
        },
        'Infanta': { 
            barangays: ['Abiawin', 'Amolongin', 'Antikin', 'Bacong', 'Banugao', 'Batican', 'Binonoan', 'Binulasan', 'Boboin', 'Comon', 'Dinahican', 'Gumian', 'Ilog', 'Ingas', 'Poblacion'], 
            zipCode: '4336' 
        },
        'Real': { 
            barangays: ['Bagong Silang', 'Capalong', 'Cawayan', 'Kiloloron', 'Llavac', 'Luna', 'Maunlad', 'Pandan', 'Poblacion', 'Tagumpay', 'Tanauan', 'Tignoan', 'Ungos', 'Villarica', 'Masikap'], 
            zipCode: '4335' 
        },
        'Mauban': { 
            barangays: ['Apad', 'Bagong Bayan', 'Bali', 'Baliisan', 'Bato', 'Cagbalete', 'Cagsiay', 'Concepcion', 'Liwayway', 'Lual', 'Luchena', 'Macasin', 'Poblacion', 'Rizaliana', 'San Gabriel'], 
            zipCode: '4330' 
        },
        'Pagbilao': { 
            barangays: ['Alupaye', 'Antipolo', 'Apad', 'Bantigue', 'Barangay I', 'Barangay II', 'Barangay III', 'Binahaan', 'Bukal', 'Ibabang Bagumbungan', 'Ilayang Bagumbungan', 'Ibabang Polo', 'Ilayang Polo', 'Kanlurang Malicboy', 'Silangang Malicboy'], 
            zipCode: '4302' 
        }
    }
}

    // Get previous form data from Flask template
    const previousProvince = "{{ form_data.province|default('')|escapejs }}";
    const previousCity = "{{ form_data.city|default('')|escapejs }}";
    const previousBarangay = "{{ form_data.barangay|default('')|escapejs }}";
    const previousZipCode = "{{ form_data.zip_code|default('')|escapejs }}";

    console.log('Previous address data:', {
        province: previousProvince,
        city: previousCity,
        barangay: previousBarangay,
        zipCode: previousZipCode
    });

    // Initialize address dropdowns
    function initializeAddressDropdowns() {
        populateProvinces();
        
        // If we have previous data, restore it
        if (previousProvince) {
            console.log('Restoring previous address data...');
            setTimeout(() => {
                restoreAddressSelections();
            }, 100);
        }
    }

    function populateProvinces() {
        provinceSelect.innerHTML = '<option value="">Select Province</option>';
        Object.keys(addressData).forEach(prov => {
            const option = document.createElement('option');
            option.value = prov;
            option.textContent = prov;
            provinceSelect.appendChild(option);
        });
        
        // Set previous province if exists
        if (previousProvince) {
            provinceSelect.value = previousProvince;
        }
    }

    function populateCities(selectedProvince, selectedCity = '') {
        citySelect.innerHTML = '<option value="">Select City/Municipality</option>';
        if (selectedProvince && addressData[selectedProvince]) {
            citySelect.disabled = false;
            Object.keys(addressData[selectedProvince]).forEach(city => {
                const option = document.createElement('option');
                option.value = city;
                option.textContent = city;
                citySelect.appendChild(option);
            });
            
            // Set previous city if exists
            if (selectedCity) {
                citySelect.value = selectedCity;
            }
        } else {
            citySelect.disabled = true;
            barangaySelect.disabled = true;
            barangaySelect.innerHTML = '<option value="">Select Barangay</option>';
            if (zipCodeDisplay) zipCodeDisplay.value = '';
        }
    }

    function populateBarangays(selectedProvince, selectedCity, selectedBarangay = '') {
        barangaySelect.innerHTML = '<option value="">Select Barangay</option>';
        if (selectedProvince && selectedCity && addressData[selectedProvince] && addressData[selectedProvince][selectedCity]) {
            barangaySelect.disabled = false;
            addressData[selectedProvince][selectedCity].barangays.forEach(barangay => {
                const option = document.createElement('option');
                option.value = barangay;
                option.textContent = barangay;
                barangaySelect.appendChild(option);
            });
            
            // Set previous barangay if exists
            if (selectedBarangay) {
                barangaySelect.value = selectedBarangay;
            }
            
            // Auto-fill zip code when city is selected
            if (zipCodeDisplay && addressData[selectedProvince][selectedCity].zipCode) {
                zipCodeDisplay.value = addressData[selectedProvince][selectedCity].zipCode;
            }
        } else {
            barangaySelect.disabled = true;
            if (zipCodeDisplay) zipCodeDisplay.value = '';
        }
    }

    function restoreAddressSelections() {
        console.log('Restoring address selections:', {
            province: previousProvince,
            city: previousCity,
            barangay: previousBarangay
        });

        // Set province
        if (previousProvince && provinceSelect.querySelector(`option[value="${previousProvince}"]`)) {
            provinceSelect.value = previousProvince;
            console.log('Province restored:', previousProvince);
            
            // Populate cities for the selected province
            populateCities(previousProvince, previousCity);
            
            // Set city after a short delay to ensure options are populated
            setTimeout(() => {
                if (previousCity && citySelect.querySelector(`option[value="${previousCity}"]`)) {
                    citySelect.value = previousCity;
                    console.log('City restored:', previousCity);
                    
                    // Populate barangays for the selected city
                    populateBarangays(previousProvince, previousCity, previousBarangay);
                    
                    // Set barangay after a short delay
                    setTimeout(() => {
                        if (previousBarangay && barangaySelect.querySelector(`option[value="${previousBarangay}"]`)) {
                            barangaySelect.value = previousBarangay;
                            console.log('Barangay restored:', previousBarangay);
                        }
                        
                        // Set zip code
                        if (previousZipCode && zipCodeDisplay) {
                            zipCodeDisplay.value = previousZipCode;
                        }
                    }, 50);
                }
            }, 50);
        }
    }

    // Event listeners for address dropdowns
    provinceSelect.addEventListener('change', function() {
        const selectedProvince = this.value;
        populateCities(selectedProvince);
        barangaySelect.disabled = true;
        barangaySelect.innerHTML = '<option value="">Select Barangay</option>';
        if (zipCodeDisplay) zipCodeDisplay.value = '';
        
        // Save to session storage for form restoration
        saveFormDataToSession();
    });

    citySelect.addEventListener('change', function() {
        const selectedProvince = provinceSelect.value;
        const selectedCity = this.value;
        populateBarangays(selectedProvince, selectedCity);
        
        // Save to session storage for form restoration
        saveFormDataToSession();
    });

    barangaySelect.addEventListener('change', function() {
        // Save to session storage for form restoration
        saveFormDataToSession();
    });

    // Save form data to session storage
    function saveFormDataToSession() {
        const formData = {
            province: provinceSelect.value,
            city: citySelect.value,
            barangay: barangaySelect.value,
            zip_code: zipCodeDisplay ? zipCodeDisplay.value : '',
            first_name: document.getElementById('first_name')?.value || '',
            last_name: document.getElementById('last_name')?.value || '',
            middle_name: document.getElementById('middle_name')?.value || '',
            dob: document.getElementById('dob')?.value || '',
            contact: document.getElementById('contact')?.value || '',
            username: document.getElementById('username')?.value || '',
            email: document.getElementById('email')?.value || '',
            password: document.getElementById('password')?.value || '',
            confirm_password: document.getElementById('confirm_password')?.value || ''
        };
        
        sessionStorage.setItem('registerFormData', JSON.stringify(formData));
    }

    // Load form data from session storage
    function loadFormDataFromSession() {
        const savedData = sessionStorage.getItem('registerFormData');
        if (savedData) {
            return JSON.parse(savedData);
        }
        return null;
    }

    // Initialize form with session data if available
    function initializeFormWithSessionData() {
        const sessionData = loadFormDataFromSession();
        if (sessionData) {
            console.log('Loading form data from session storage:', sessionData);
            
            // Populate form fields
            Object.keys(sessionData).forEach(key => {
                const element = document.querySelector(`[name="${key}"]`);
                if (element && sessionData[key]) {
                    element.value = sessionData[key];
                }
            });
            
            // Clear session storage after loading
            sessionStorage.removeItem('registerFormData');
        }
    }

    // Enhanced form validation
    function setupFormValidation() {
        const form = document.getElementById('registerForm');
        const submitButton = form.querySelector('.submit-btn');
        const btnText = submitButton.querySelector('.btn-text');
        const btnLoader = submitButton.querySelector('.btn-loader');
        
        // Validation functions
        function validateFirstName() {
            const firstName = document.getElementById('first_name');
            const errorElement = document.getElementById('first_name_error');
            
            if (!firstName.value.trim()) {
                showError(firstName, errorElement, 'First name is required');
                return false;
            }
            
            if (firstName.value.trim().length < 5) {
                showError(firstName, errorElement, 'First name must be at least 5 characters');
                return false;
            }
            
            if (!/^[a-zA-Z\s]+$/.test(firstName.value.trim())) {
                showError(firstName, errorElement, 'First name can only contain letters and spaces');
                return false;
            }
            
            clearError(firstName, errorElement);
            return true;
        }
        
        function validateLastName() {
            const lastName = document.getElementById('last_name');
            const errorElement = document.getElementById('last_name_error');
            
            if (!lastName.value.trim()) {
                showError(lastName, errorElement, 'Last name is required');
                return false;
            }
            
            if (lastName.value.trim().length < 5) {
                showError(lastName, errorElement, 'Last name must be at least 5 characters');
                return false;
            }
            
            if (!/^[a-zA-Z\s]+$/.test(lastName.value.trim())) {
                showError(lastName, errorElement, 'Last name can only contain letters and spaces');
                return false;
            }
            
            clearError(lastName, errorElement);
            return true;
        }
        
        function validateMiddleName() {
            const middleName = document.getElementById('middle_name');
            const errorElement = document.getElementById('middle_name_error');
            
            if (middleName.value.trim() && !/^[a-zA-Z\s]+$/.test(middleName.value.trim())) {
                showError(middleName, errorElement, 'Middle name can only contain letters and spaces');
                return false;
            }
            
            clearError(middleName, errorElement);
            return true;
        }
        function validateDOB() {
    const dob = document.getElementById('dob');
    const errorElement = document.getElementById('dob_error');
    
    if (!dob.value) {
        showError(dob, errorElement, 'Date of birth is required');
        return false;
    }
    
    const birthDate = new Date(dob.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    // ✅ RESTRICTION: Maximum birth year is 2008 (minimum 18 years old)
    const maxBirthYear = 2007;
    if (birthDate.getFullYear() > maxBirthYear) {
        showError(dob, errorElement, `You must be at least 18 years old to register (born ${maxBirthYear} or earlier)`);
        return false;
    }
    
    if (age < 18) {
        showError(dob, errorElement, 'You must be at least 18 years old to register');
        return false;
    }
    
    if (age > 100) {
        showError(dob, errorElement, 'Maximum age for registration is 100 years old');
        return false;
    }
    
    // Update age display
    const ageDisplay = document.getElementById('ageDisplay');
    ageDisplay.innerHTML = `<span class="age-text">${age} years old</span>`;
    
    clearError(dob, errorElement);
    return true;
}
        
        function validateContact() {
            const contact = document.getElementById('contact');
            const errorElement = document.getElementById('contact_error');
            
            if (!contact.value) {
                showError(contact, errorElement, 'Phone number is required');
                return false;
            }
            
            if (!/^9\d{9}$/.test(contact.value)) {
                showError(contact, errorElement, 'Please enter a valid Philippine mobile number (e.g., 9123456789)');
                return false;
            }
            
            clearError(contact, errorElement);
            return true;
        }
        
        function validateUsername() {
    const username = document.getElementById('username');
    const errorElement = document.getElementById('username_error');
    const value = username.value.trim();

    if (!value) {
        showError(username, errorElement, 'Username is required');
        return false;
    }

    if (value.length < 5) {
        showError(username, errorElement, 'Username must be at least 5 characters');
        return false;
    }

    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
        showError(username, errorElement, 'Username can only contain letters, numbers, and underscores');
        return false;
    }

    // ✅ Check if first character is a capital letter
    if (!/^[A-Z]/.test(value)) {
        showError(username, errorElement, 'Username must start with a capital letter');
        return false;
    }

    clearError(username, errorElement);
    return true;
}

        
        function validateEmail() {
            const email = document.getElementById('email');
            const errorElement = document.getElementById('email_error');
            
            if (!email.value) {
                showError(email, errorElement, 'Email address is required');
                return false;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                showError(email, errorElement, 'Please enter a valid email address(example@gmail.com)');
                return false;
            }
            
            clearError(email, errorElement);
            return true;
        }
        
        function validatePassword() {
            const password = document.getElementById('password');
            const errorElement = document.getElementById('password_error');
            
            if (!password.value) {
                showError(password, errorElement, 'Password is required');
                return false;
            }
            
            if (password.value.length < 8) {
                showError(password, errorElement, 'Password must be at least 8 characters long');
                return false;
            }
            
            const hasUpperCase = /[A-Z]/.test(password.value);
            const hasLowerCase = /[a-z]/.test(password.value);
            const hasNumbers = /\d/.test(password.value);
            
            if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
                showError(password, errorElement, 'Password must contain uppercase, lowercase letters, and numbers');
                return false;
            }
            
            clearError(password, errorElement);
            return true;
        }
        
        function validateConfirmPassword() {
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirm_password');
            const errorElement = document.getElementById('confirm_password_error');
            
            if (!confirmPassword.value) {
                showError(confirmPassword, errorElement, 'Please confirm your password');
                return false;
            }
            
            if (password.value !== confirmPassword.value) {
                showError(confirmPassword, errorElement, 'Passwords do not match');
                return false;
            }
            
            clearError(confirmPassword, errorElement);
            return true;
        }
        
        function validateAddress() {
            const province = document.getElementById('province');
            const city = document.getElementById('city');
            const barangay = document.getElementById('barangay');
            
            let isValid = true;
            
            if (!province.value) {
                showError(province, document.getElementById('province_error'), 'Please select a province');
                isValid = false;
            } else {
                clearError(province, document.getElementById('province_error'));
            }
            
            if (!city.value) {
                showError(city, document.getElementById('city_error'), 'Please select a city/municipality');
                isValid = false;
            } else {
                clearError(city, document.getElementById('city_error'));
            }
            
            if (!barangay.value) {
                showError(barangay, document.getElementById('barangay_error'), 'Please select a barangay');
                isValid = false;
            } else {
                clearError(barangay, document.getElementById('barangay_error'));
            }
            
            return isValid;
        }
        
        // Helper functions for error display
        function showError(inputElement, errorElement, message) {
            inputElement.classList.add('error');
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
        
        function clearError(inputElement, errorElement) {
            inputElement.classList.remove('error');
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
        
        // Validate all fields
        function validateForm() {
            const validations = [
                validateFirstName(),
                validateLastName(),
                validateMiddleName(),
                validateDOB(),
                validateContact(),
                validateUsername(),
                validateEmail(),
                validatePassword(),
                validateConfirmPassword(),
                validateAddress()
            ];
            
            return validations.every(validation => validation === true);
        }
        
        // Event listeners for real-time validation
        document.getElementById('first_name').addEventListener('blur', validateFirstName);
        document.getElementById('last_name').addEventListener('blur', validateLastName);
        document.getElementById('middle_name').addEventListener('blur', validateMiddleName);
        document.getElementById('dob').addEventListener('change', validateDOB);
        document.getElementById('contact').addEventListener('blur', validateContact);
        document.getElementById('username').addEventListener('blur', validateUsername);
        document.getElementById('email').addEventListener('blur', validateEmail);
        document.getElementById('password').addEventListener('blur', validatePassword);
        document.getElementById('confirm_password').addEventListener('blur', validateConfirmPassword);
        
        // Save form data on input
        form.addEventListener('input', saveFormDataToSession);
        
        // Form submission
        form.addEventListener('submit', function(e) {
            // Save current form state before submission
            saveFormDataToSession();
            
            // Validate form before submission
            if (validateForm()) {
                // Show loading state
                btnText.style.display = 'none';
                btnLoader.style.display = 'flex';
                submitButton.disabled = true;
                
                // Form will continue with normal submission
            } else {
                e.preventDefault();
                // Scroll to first error
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }

    function setupAgeCalculation() {
    const dobInput = document.getElementById('dob');
    const ageDisplay = document.getElementById('ageDisplay');

    function calculateAgeFromDOB(dobString) {
        const dob = new Date(dobString);
        const today = new Date();
        if (isNaN(dob.getTime())) {
            return null;
        }
        let age = today.getFullYear() - dob.getFullYear();
        const monthDiff = today.getMonth() - dob.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
        return age;
    }

    function updateAgeDisplay() {
        const dobValue = dobInput.value;
        if (dobValue) {
            const age = calculateAgeFromDOB(dobValue);
            const birthYear = new Date(dobValue).getFullYear();
            
            if (birthYear < 1990) {
                ageDisplay.innerHTML = `<span class="age-text invalid">Must be born in 1990 or later</span>`;
            } else if (birthYear > 2007) {
                ageDisplay.innerHTML = `<span class="age-text invalid">Must be born in 2007 or earlier</span>`;
            } else if (age === null) {
                ageDisplay.innerHTML = `<span class="age-text invalid">Invalid date format</span>`;
            } else if (age < 0) {
                ageDisplay.innerHTML = `<span class="age-text invalid">Future date not allowed</span>`;
            } else if (age > 150) {
                ageDisplay.innerHTML = `<span class="age-text">${age} years old (very old!)</span>`;
            } else if (age >= 0) {
                ageDisplay.innerHTML = `<span class="age-text">${age} years old</span>`;
            } else {
                ageDisplay.innerHTML = `<span class="age-text invalid">Invalid date</span>`;
            }
        } else {
            ageDisplay.innerHTML = `<span class="age-text">Select your date of birth (1990-2007)</span>`;
        }

    updateAgeDisplay();
    dobInput.addEventListener('change', updateAgeDisplay);
    dobInput.addEventListener('input', updateAgeDisplay);
}

        function updateAgeDisplay() {
            const dobValue = dobInput.value;
            if (dobValue) {
                const age = calculateAgeFromDOB(dobValue);
                if (age === null) {
                    ageDisplay.innerHTML = `<span class="age-text invalid">Invalid date format</span>`;
                } else if (age < 0) {
                    ageDisplay.innerHTML = `<span class="age-text invalid">Future date not allowed</span>`;
                } else if (age > 150) {
                    ageDisplay.innerHTML = `<span class="age-text">${age} years old (very old!)</span>`;
                } else if (age >= 0) {
                    ageDisplay.innerHTML = `<span class="age-text">${age} years old</span>`;
                } else {
                    ageDisplay.innerHTML = `<span class="age-text invalid">Invalid date</span>`;
                }
            } else {
                ageDisplay.innerHTML = `<span class="age-text">Select your date of birth</span>`;
            }
        }

        updateAgeDisplay();
        dobInput.addEventListener('change', updateAgeDisplay);
        dobInput.addEventListener('input', updateAgeDisplay);
    }

   // Initialize everything
    initializeAddressDropdowns();
    initializeFormWithSessionData();
    setupFormValidation();
    setupAgeCalculation(); 

// Add HTML max and min attributes to restrict date selection
document.getElementById('dob').max = '2007-12-31';
document.getElementById('dob').min = '1990-01-01';
    // Add CSS for error states
    const style = document.createElement('style');
    style.textContent = `
        .modern-input.error {
            border-color: #e74c3c;
            box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.2);
        }
        
        .error-message {
            color: #e74c3c;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: none;
        }
        
        .age-text.invalid {
            color: #e74c3c;
        }
    `;
    document.head.appendChild(style);
});
const emailInput = document.getElementById("email");
const emailHint = document.getElementById("email-hint");

emailInput.addEventListener("input", function() {
    const email = this.value.trim().toLowerCase();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/;

    // check for disposable or fake domains
    const disposableDomains = [
        "tempmail.com", "throwaway.com", "fake.com", "example.com", 
        "mailinator.com", "guerrillamail.com", "10minutemail.com", 
        "trashmail.com", "yopmail.com"
    ];
    
    const emailDomain = email.split("@")[1];
    let isValid = emailRegex.test(email);

    if (isValid && disposableDomains.includes(emailDomain)) {
        isValid = false;
        emailHint.textContent = "Please use a permanent email address.";
    } else if (!isValid) {
        emailHint.textContent = "Please enter a valid email address (e.g., example@gmail.com)";
    } else {
        emailHint.textContent = "Looks good";
    }

    // style handling
    if (!isValid) {
        emailInput.classList.add("input-error");
        emailHint.classList.add("hint-error");
    } else {
        emailInput.classList.remove("input-error");
        emailHint.classList.remove("hint-error");
    }
});
