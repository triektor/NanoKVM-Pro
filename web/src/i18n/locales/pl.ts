const pl = {
  translation: {
    head: {
      desktop: 'Zdalny pulpit',
      login: 'Login',
      changePassword: 'Zmień Hasło',
      terminal: 'Terminal',
      wifi: 'Wi-Fi'
    },
    auth: {
      login: 'Login',
      placeholderUsername: 'Wprowadź nazwę użykownika',
      placeholderPassword: 'wprowadź hasło',
      placeholderPassword2: 'wprowadź hasło ponownie',
      noEmptyUsername: 'nazwa użykownika nie może być pusta',
      noEmptyPassword: 'hasło nie może być puste',
      noAccount:
        'Nie udało się uzyskać informacji o użytkowniku, odśwież stronę lub zresetuj hasło',
      invalidUser: 'Błędne hasło lub nazwa użykownika',
      error: 'niespodziewany błąd',
      changePassword: 'Zmień Hasło',
      changePasswordDesc:
        'Dla bezpieczeństwa Twojego urządzenia, proszę zmień hasło do logowania w sieci.',
      differentPassword: 'hasła nie zgadzają się',
      illegalUsername: 'nazwa użytkownika zawiera niedozwolone znaki',
      illegalPassword: 'hasło zawiera niedozwolone znaki',
      forgetPassword: 'Zapomiałeś hasła?',
      ok: 'Ok',
      cancel: 'Anuluj',
      loginButtonText: 'Zaloguj się',
      tips: {
        reset1: 'Web default account:',
        reset2: 'SSH default account:',
        reset3: 'To reset the passwords, please refer to ',
        change1: 'Please note that this action will change the following passwords:',
        change2: 'Web login password',
        change3: 'System root password (SSH login password)',
        change4: 'To reset the passwords, please refer to '
      }
    },
    assistant: {
      title: 'Smart Assistant',
      tips: {
        intro:
          'Smart Assistant to eksperymentalna funkcja NanoKVM, która umożliwia zapoznanie się z modelem wizyjno-językowym (VLM) do zautomatyzowanych operacji komputerowych, często nazywanych „użytkowaniem komputera”.\nPrzed użyciem tej funkcji należy ustawić tryb wideo na przesyłanie MJPEG i rozdzielczość ekranu na 720p lub niższą.\nSmart Assistant obecnie korzysta z zewnętrznej usługi modelu VLM, która wymaga podania odpowiedniego adresu serwera modelu i klucza API.\nOznacza to, że wskazany serwer modelu będzie odbierał zrzuty ekranu komputera, co może wiązać się z opłatami za tokeny.\nAby uniknąć tych problemów, można również skonfigurować własny serwer modelu VLM w sieci lokalnej.',
        content:
          "Duże modele nadal wiążą się z nieprzewidywalnym ryzykiem halucynacji i ograniczonymi możliwościami operacyjnymi, co może prowadzić do niezamierzonych działań, które mogą uszkodzić dane na komputerze. Musisz być świadomy tego ryzyka. Podczas działania Asystenta Inteligentnego należy monitorować jego działania i być gotowym do przerwania wszelkich potencjalnie ryzykownych operacji w dowolnym momencie!\nKliknięcie poniższego przycisku spowoduje otwarcie Asystenta Inteligentnego w nowym oknie. W ten sposób potwierdzasz i akceptujesz powyższe zagrożenia.\nZe względów bezpieczeństwa usługa ta jest obecnie ograniczona do jednego użytkownika. Usługa jest automatycznie wyłączana po zamknięciu strony, wymagając ponownego kliknięcia przycisku w celu rozpoczęcia nowej sesji.",
        contribute:
          'Kod jest udostępniony na zasadach open source, więc zachęcamy do jego przejrzenia. Zachęcamy również do wniesienia wkładu!',
        warning: 'Ostrzeżenie'
      },
      install: 'Zainstaluj zależności',
      tryNow: 'Wypróbuj teraz'
    },
    wifi: {
      title: 'Wi-Fi',
      description: 'Skonfiguruj Wi-Fi dla NanoKVM',
      success: 'Sprawdź stan sieci NanoKVM na urządzeniu.',
      failed: 'Operacja nie powiodła się. Spróbuj ponownie.',
      invalidMode:
        'Obecny tryb nie obsługuje konfiguracji sieci. Przejdź do swojego urządzenia i włącz tryb konfiguracji Wi-Fi.',
      confirmBtn: 'Ok',
      finishBtn: 'Powodzenie'
    },
    notification: {
      browser: {
        title: 'Rekomendacja przeglądarki',
        description:
          'Aby zapewnić najlepsze wrażenia użytkownika, zalecamy korzystanie z przeglądarki Chrome. Chociaż dążymy do zapewnienia kompatybilności ze wszystkimi głównymi przeglądarkami, niektóre zaawansowane funkcje mogą nie działać prawidłowo poza Chrome.'
      },
      h265: {
        title: 'Ostrzeżenie',
        description:
          "Fabrycznie zainstalowane oprogramowanie układowe urządzenia jest całkowicie pozbawione funkcji kodowania i dekodowania wideo H.265/HEVC.\n\n" +
          'Wszelkie modyfikacje oprogramowania sprzętowego z inicjatywy użytkownika, ręczna instalacja modułów H.265 innych firm lub samodzielne opracowywanie funkcji HEVC stanowią przejęcie przez użytkownika końcowego wszelkich związanych z tym ryzyk. Ryzyko to obejmuje między innymi opłaty licencyjne za patenty, odpowiedzialność prawną, problemy ze zgodnością urządzeń oraz spadek wydajności.\n\n' +
          'Producent wyraźnie zrzeka się wszelkiej odpowiedzialności za działanie, bezpieczeństwo lub zgodność z przepisami prawnymi wszelkich funkcji H.265 dostosowanych do potrzeb użytkownika.',
        notSupported: 'Obecna przeglądarka nie obsługuje standardu H.265!'
      },
      btnOk: 'OK'
    },
    screen: {
      title: 'Ekran',
      video: 'Tryb wideo',
      quality: 'Jakość',
      qualityAuto: 'Automatyczny',
      qualityLossless: 'Bezstratny',
      qualityHigh: 'Wysoki',
      qualityMedium: 'Średni',
      qualityLow: 'Niski',
      scale: 'Skala',
      resetHdmi: 'Reset HDMI',
      noSignal: 'HDMI brak sygnału',
      inconsistentVideoMode: 'Odtwarzanie wstrzymane. Odtwarzany jest inny tryb wideo.',
      upload: 'Wgraj',
      advanced: 'Zaawansowane'
    },
    volume: {
      title: 'Volume'
    },
    microphone: {
      title: 'Mikrofon',
      notMounted: 'Mikrofon nie jest podłączony',
      tip1: 'Wirtualny mikrofon nie jest podłączony na zdalnym hoście. Czy chcesz go teraz podłączyć i włączyć?',
      tip2: 'Możesz to również zrobić później "Ustawienia > Urządzenie > Virtualny mikrofon".',
      confirm: 'Uruchom',
      cancel: 'Anulować'
    },
    keyboard: {
      title: 'Klawiatura',
      paste: 'Wklej',
      tips: 'Tylko standardowe klawiaturowe znaki i symbole są obsługiwane.',
      placeholder: 'Proszę wprowadzić coś',
      submit: 'Prześlij',
      virtual: 'Klawiatura',
      ctrlaltdel: 'Ctrl+Alt+Del',
      shortcut: {
        title: 'Skróty',
        custom: 'Custom',
        capture: 'Kliknij tutaj, aby przechwycić skrót',
        clear: 'Czyszczenie',
        save: 'Zapisz',
        captureTips:
          'Przechwytywanie klawiszy systemowych (takich jak klawisz Windows) wymaga uprawnień pełnoekranowych.',
        enterFullScreen: 'Przełącz tryb pełnoekranowy.'
      },
      leaderKey: {
        title: 'Leader Key',
        desc: 'Bypass browser restrictions and send system shortcuts directly to the remote host.',
        howToUse: 'Jak używać',
        simultaneous: {
          title: 'Tryb jednoczesny',
          desc1: 'Naciśnij i przytrzymaj klawisz Leader, a następnie naciśnij skrót.',
          desc2: 'Intuicyjne, ale może kolidować ze skrótami systemowymi.'
        },
        sequential: {
          title: 'Sequential Mode',
          desc1:
            'Press the Leader Key → press the shortcut in sequence → press the Leader Key again.',
          desc2: 'Requires more steps, but completely avoids system conflicts.'
        },
        enable: 'Enable Leader Key',
        tip: 'When assigned as a Leader Key, this key functions exclusively as a shortcut trigger and loses its default behavior.',
        placeholder: 'Please press the Leader Key',
        shiftRight: 'Prawy Shift',
        ctrlRight: 'Prawy Ctrl',
        metaRight: 'Prawy Win',
        submit: 'Submit',
        recorder: {
          rec: 'REC',
          activate: 'Activate keys',
          input: 'Proszę nacisnąć skrót...'
        }
      }
    },
    mouse: {
      title: 'Myszka',
      cursor: 'Styl znacznika',
      default: 'Domyślny kursor',
      pointer: 'Wskazujący kursor',
      cell: 'Kursor komórki',
      text: 'Kursor tekstowy',
      grab: 'Kursor chwytania',
      hide: 'Ukruj kursor',
      mode: 'Tryb myszki',
      absolute: 'Tryb bezwzględny',
      relative: 'Tryb względny',
      direction: 'Wheel direction',
      scrollUp: 'Przewiń w górę',
      scrollDown: 'Przewiń w dół',
      speed: 'Wheel speed',
      fast: 'Szybko',
      slow: 'Wolno',
      requestPointer: 'Korzystanie z trybu względnego. Kliknij pulpit, aby uzyskać wskaźnik myszy.',
     resetHid: 'Zresetuj HID',
      hidOnly: {
        title: 'Tryb HID-Only',
        desc: "Jeśli mysz i klawiatura przestają reagować, a zresetowanie HID nie pomaga, może to być problem ze zgodnością między NanoKVM a urządzeniem. Spróbuj włączyć tryb HID-Only, aby uzyskać lepszą zgodność.",
        tip1: 'Włączenie trybu HID-Only spowoduje odmontowanie wirtualnego dysku i wirtualnej sieci',
        tip2: 'W trybie HID-Only montowanie obrazu jest wyłączone',
        enable: 'Włącz tryb HID-Only',
        disable: 'Wyłącz tryb HID-Only'
      }
    },
    image: {
      title: 'Obrazy',
      loading: 'Ładowanie...',
      empty: 'Nic nie znaleziono',
      upload: 'Prześlij obraz',
      uploaded: 'Obraz przesłany',
      mount: 'Zamontuj obraz',
      mounted: 'Zmontowany',
      fetchError: 'Nie udało się pobrać listy obrazów. Odśwież i spróbuj ponownie.',
      uploadError: 'Nie udało się przesłać, spróbuj ponownie',
      mountMode: 'Tryb montowania',
      readOnly: 'Tylko do odczytu',
      mountFailed: 'Nie udało się zamontować obrazu',
      mountDesc:
        'W niektórych systemach wymagane jest wyjęcie dysku wirtualnego na zdalnym hoście przed zamontowaniem obrazu.',
      unmountFailed: 'Odmontowanie nie powiodło się',
      unmountDesc:
        'W niektórych systemach należy ręcznie wysunąć obraz na hoście zdalnym przed odmontowaniem.',
      refresh: 'Odśwież listę obrazów',
      download: 'Pobierz obraz',
      attention: 'Uwaga',
      deleteConfirm: 'Czy na pewno chcesz usunąć ten obraz?',
      okBtn: 'Tak',
      cancelBtn: 'Nie'
    },
    script: {
      title: 'Skrypty',
      upload: 'Prześlij',
      run: 'Uruchom',
      runBackground: 'Uruchomiony w tle',
      runFailed: 'Uruchomienie nie powiodło się',
      attention: 'Uwaga',
      delDesc: 'Czy na pewno chcesz usunąć ten plik?',
      confirm: 'Tak',
      cancel: 'Nie',
      delete: 'Usuń',
      close: 'Zamknij'
    },
    terminal: {
      title: 'Terminal',
      nanokvm: 'Terminal NanoKVM',
      serial: 'Terminal portu szeregowego',
      serialPort: 'Port szeregowy',
      serialPortPlaceholder: 'Wprowadź port szeregowy',
      baudrate: 'Szybkość transmisji',
      parity: 'Kontrola parzystości',
      parityNone: 'Brak kontroli',
      parityEven: 'Parzystość',
      parityOdd: 'Nieparzystość',
      flowControl: 'Kontrola przepływu',
      flowControlNone: 'Brak kontroli',
      flowControlSoft: 'Miękka',
      flowControlHard: 'Twarda',
      dataBits: 'Bity danych',
      stopBits: 'Bity stopu',
      confirm: 'Ok'
    },
    wol: {
      title: 'Wake-on-LAN',
      sending: 'Wysyłanie komendy...',
      sent: 'Komenda wysłana',
      input: 'Wprowadź numer adresu MAC',
      ok: 'Ok'
    },
    download: {
      title: 'Pobieranie obrazów',
      input: 'Proszę wprowadzić adres URL obrazu zdalnego',
      ok: 'Ok',
      disabled: '/partycja danych to RO, więc nie możemy pobrać obrazu'
    },
    power: {
      title: 'Zasilanie',
      showConfirm: 'Potwierdzenie',
      showConfirmTip: 'Operacje zasilania wymagają dodatkowego potwierdzenia',
      reset: 'Reset',
      power: 'Zasilanie',
      powerShort: 'Zasilanie (krótkie kliknięcie)',
      powerLong: 'Zasilanie (długie kliknięcie)',
      resetConfirm: 'Kontynuuj operację resetowania?',
      powerConfirm: 'Kontynuuj operację zasilania?',
      okBtn: 'Tak',
      cancelBtn: 'Nie'
    },
    settings: {
      title: 'Ustawienia',
      about: {
        title: 'NanoKVM - informacje',
        information: 'Informacje o systemie',
        ip: 'IP',
        mdns: 'mDNS',
        application: 'Wersja oprogramowania',
        applicationTip: 'Wersja aplikacji NanoKVM',
        arch: 'Arch',
        device_number: 'Numer urządzenia',
        image: 'Wersja obrazu',
        imageTip: 'NanoKVM wersja obrazu systemu',
        deviceKey: 'Klucz urządzenia',
        community: 'Społeczność'
        hostname: 'Hostname',
        hostnameUpdated: 'Zaktualizowano nazwę hosta. Uruchom ponownie, aby zastosować zmiany..',
        pikvm: {
          title: 'Przełącz na PiKVM',
          attention: 'Uwaga',
          desc1: 'Czy na pewno chcesz przełączyć obecny system na PiKVM??',
          desc2: 'Urządzenie automatycznie uruchomi się ponownie po zmianie systemu.',
          confirm: 'Potwierdzam'
        },
        ipType: {
          Wired: 'Przewodowy',
          Wireless: 'Bezprzewodowy',
          Other: 'Inny'
        }
      },
      appearance: {
        title: 'Wygląd',
        display: 'Wyświetlacz',
        language: 'Język',
        languageDesc: 'Wybierz język interfejsu',
        webTitle: 'Tytuł strony',
        webTitleDesc: 'Dostosuj tytuł strony internetowej',
        menuBar: {
          title: 'Menu Bar',
          mode: 'Tryb wyświetlania',
          modeDesc: 'Wyświetl pasek menu na ekranie',
          modeOff: 'Off',
          modeAuto: 'Automatyczne ukrywanie',
          modeAlways: 'Zawsze widoczny',
          icons: 'Ikony podmenu',
          iconsDesc: 'Wyświetl ikony podmenu na pasku menu'
        }
      },
      screen: {
        title: 'Ekran',
        videoMode: {
          title: 'Tryb wideo',
          description: 'Wybierz metodę kodowania i transmisji'
        },
        edid: {
          description: 'Wybierz parametry wyświetlania',
          default: 'Domyślne',
          custom: 'Custom',
          document: 'Dokument'
        },
        rateControlMode: {
          title: 'Tryb kontroli szybkości',
          description: 'Wybierz metodę sterowania szybkością transmisji bitów',
          cbr: 'CBR (stała przepływność): Priorytetem jest stabilność połączenia. Minimalizuje zacinanie się, ale jakość obrazu może spaść w scenach z dużą ilością ruchu.',
          vbr: 'VBR (zmienna przepływność): Priorytetem jest przejrzystość obrazu. Sceny o dużej dynamice mogą powodować skoki przepustowości, co może prowadzić do opóźnień lub zacięć..'
        },
        bitrate: {
          title: 'Bitrate',
          description: 'Balance image clarity with bandwidth usage',
          lower:
            'Lower values reduce latency on poor networks but compromise image quality, potentially causing blur or artifacts.',
          higher:
            'Higher values improve image clarity but consume more bandwidth. May increase latency if the connection is slow.'
        },
        gop: {
          description: 'Set the interval between full keyframes',
          lower:
            'Lower values send full frames more frequently. This speeds up recovery from visual artifacts but consumes more bandwidth and reduces image detail.',
          higher:
            'Higher values optimize for incremental updates. This improves image detail and saves bandwidth, but recovery from visual artifacts will take longer.'
        },
        quality: {
          title: 'Jakość',
          description: 'Ustaw jakość wyświetlanego obrazu'
        },
        fps: {
          auto: 'Auto',
          description: 'Ustaw liczbę klatek na sekundę wyświetlania',
          tip1: "Ustawienie wartości na 0 włącza tryb automatyczny, synchronizując wyświetlacz z szybkością klatek zdalnego hosta.",
          tip2: 'Obniżenie liczby klatek na sekundę znacząco zmniejsza zużycie pasma. Zmniejsz ją ręcznie w przypadku niestabilności sieci lub gdy wysoka liczba klatek na sekundę nie jest wymagana.'
        },
        scale: {
          title: 'Scala',
          description: 'Ustaw współczynnik skalowania wyświetlacza'
        }
      },
      device: {
        title: 'Urządzenie',
        oled: {
          title: 'OLED',
          description: 'Wyłącz ekran OLED po czasie',
          0: 'Never',
          15: '15 sec',
          30: '30 sec',
          60: '1 min',
          180: '3 min',
          300: '5 min',
          600: '10 min',
          1800: '30 min',
          3600: '1 hour'
        },
        wifi: {
          title: 'Wi-Fi',
          description: 'Ustawienia Wi-Fi',
          apMode: 'Tryb AP jest włączony, połącz się z siecią Wi-Fi ręcznie',
          others: 'Others...',
          connect: 'Połącz Wi-Fi',
          connectDesc1: 'Proszę wpisać identyfikator SSID sieci i hasło',
          connectDesc2: 'Proszę wpisać hasło, aby połączyć do tej sieci',
          disconnect: 'Czy na pewno chcesz rozłączyć sieć?',
          ssid: 'Nazwa',
          password: 'Hasło',
          joinBtn: 'Połącz',
          confirmBtn: 'Ok',
          cancelBtn: 'Anuluj'
        },
        led: {
          title: 'LED Strip',
          description: 'Configure LED strip',
          horizontal: 'Number of horizontal beads',
          vertical: 'Number of vertical beads',
          brightness: 'LED brightness',
          restart: 'Turn the LED strip off and on to apply the new configuration.'
        },
        passthrough: {
          title: 'HDMI Passthrough',
          description: 'Uruchom HDMI passthrough',
          tip: 'Włączenie przechwytywania HDMI ogranicza przepustowość do 4K30. Wyłącz przechwytywanie HDMI, aby uzyskać przepustowość 4K60..'
        },
        capture: {
          title: 'HDMI',
          description: 'Enable HDMI output/capture',
          tip: 'Włączenie funkcji przepustowości HDMI ogranicza wyjściową liczbę klatek na sekundę do standardowej rozdzielczości 4K30. Wyłącz funkcję przepustowości, aby obsługiwać niestandardowe rozdzielczości, takie jak 4K40. (Kompatybilność monitora może się różnić).'
        },
        ssh: {
          description: 'Włącz zdalny dostęp SSH',
          tip: 'Przed włączeniem zdalnego dostępu wykonaj zmianę hasła (Konto - Zmień hasło).
        },
        advanced: 'Zaawansowane ustawienia',
        staticIp: {
          title: 'Stały IP',
          config: 'Konfiguracja',
          tip: 'Aby zapobiec utracie połączenia, zaleca się przeprowadzenie konfiguracji mając fizyczny dostęp do urządzenia.',
          document: 'Sprawdź dokument.',
          enable: 'Uruchom statyczny adres IP',
          placeholder: 'Format: IP/CIDR [Gateway]\n Przykład: 192.168.1.10/24',
          notEmpty: 'Adres IP nie może być pusty.',
          notValid: 'Format adresu IP jest nieprawidłowy.',
          failed: 'Konfiguracja nie powiodła się.',
          success: 'Konfiguracja ukończona. Sprawdź, czy adres IP jest dostępny.',
          okBtn: 'Ok',
          cancelBtn: 'Anuluj'
        },
        lowPower: {
          title: 'Tryb niskiego zużycia energii',
          tips: 'Porady',
          tip1: 'Po włączeniu wyjście HDMI będzie automatycznie wyłączane w okresach bezczynności w celu zmniejszenia zużycia energii i ciepła.',
          tip2: 'Jednak wybudzenie HDMI wymaga ponownej inicjalizacji. Przez około 10 sekund może występować stan braku sygnału HDMI.',
          okBtn: 'Ok',
          cancelBtn: 'Anuluj'
        },
        mouseJiggler: {
          title: 'Mouse Jiggler',
          description: 'Zapobiega uśpieniu zdalnego hosta',
          disable: 'Wyłączyć',
          absolute: 'Tryb absolutny',
          relative: 'Tryb względny'
        },
        mdns: {
          description: 'Enable mDNS discovery service'
        },
        hidOnly: 'HID-Only Mode',
        hidOnlyDesc: 'Tryb HID-Only jest włączony, a urządzenia wirtualne są obecnie niedostępne',
        imageMounted: 'Image Mounted',
        imageMountedDesc: 'Uruchomienie urządzeń wirtualnych spowoduje odmontowanie bieżącego obrazu',
        disk: 'Virtual Disk',
        diskDesc: 'Zamontuj wirtualny U-dysk na zdalnym hoście',
        emmc: {
          warning: 'Ostrzeżenie',
          tip1: "Pierwsze zamontowanie karty eMMC spowoduje usunięcie wszystkich danych z katalogu /data w NanoKVM. Przed kontynuowaniem upewnij się, że masz kopię zapasową.",
          tip2: 'Czy chcesz kontynuować?'
        },
        network: 'Virtual Network',
        networkDesc: 'Zamontuj wirtualną kartę sieciową na zdalnym hoście',
        mic: 'Virtual Mic',
        micDesc: 'Zamontuj wirtualny mikrofon na zdalnym hoście',
        micTip:
          'Ze względu na ograniczenia punktu końcowego USB włączenie mikrofonu wirtualnego spowoduje wyłączenie dodatkowego ekranu USB.\n' +
          'Zaleca się wyłączenie tej funkcji podczas operacji BIOS-u, aby zapewnić optymalną zgodność.',
        reboot: 'Ponowne uruchomienie',
        rebootDesc: 'Czy na pewno chcesz ponownie uruchomić NanoKVM?',
        datetime: {
          timezone: 'Time zone',
          datetime: 'Datetime',
          format: 'Time format',
          synchronize: 'Synchronize time',
          lastSynchronization: 'Last synchronization: ',
          notSynchronized: 'Czas systemowy nie jest jeszcze zsynchronizowany',
          syncNow: 'Sync now'
        },
        okBtn: 'Yes',
        cancelBtn: 'No'
      },
      tailscale: {
        title: 'Tailscale',
        restart: 'Are you sure to restart Tailscale?',
        stop: 'Are you sure to stop Tailscale?',
        stopDesc: 'Log out Tailscale and disable its automatic startup on boot.',
        loading: 'Ładowanie...',
        notInstall: 'Nie znaleziono Tailscale! Proszę zainstalować.',
        install: 'Instaluj',
        installing: 'Instalowanie',
        failed: 'Instalowanie nie powiodło się',
        retry: 'Odśwież stronę i spróbuj ponownie, albo spróbuj zainstalować manualnie.',
        download: 'Pobierz',
        package: 'pakiet instalacyjny',
        unzip: 'i wypakuj pliki',
        upTailscale: 'Prześlij tailscale do NanoKVM w katalogu /usr/bin/',
        upTailscaled: 'Prześlij tailscaled do NanoKVM w katalogu /usr/sbin/',
        refresh: 'Odśwież obecną stronę',
        notLogin:
          'Urządzenie nie zostało jeszcze powiązane. Zaloguj się i powiąż to urządzenie ze swoim kontem.',
        urlPeriod: 'Ten URL jest ważny przez 10 minut',
        login: 'Zaloguj',
        loginSuccess: 'Zalogowanie pomyślne',
        enable: 'Włącz Tailscale',
        deviceName: 'Nazwa urządzenia',
        deviceIP: 'Adres IP urządzenia',
        account: 'Konto',
        logout: 'Wyloguj',
        logoutDesc: 'Are you sure you want to logout?',
        uninstall: 'Uninstall Tailscale',
        uninstallDesc: 'Are you sure you want to uninstall Tailscale?',
        okBtn: 'Tak',
        cancelBtn: 'Nie'
      },
      update: {
        title: 'Sprawdź aktualizacje',
        queryFailed: 'Uzyskanie wersji nie powiodło się',
        updateFailed: 'Aktualizacja nie powiodła się. Spróbuj ponownie.',
        isLatest: 'Oprogramowanie jest aktualne.',
        available: 'Aktualizacja jest dostępna. Czy na pewno chcesz dokonać aktualizacji?',
        updating: 'Aktualizacja rozpoczęta. Proszę czekać...',
        confirm: 'Potwierdź',
        upgrade_tip_nano:
          'Dostępna jest nowa wersja nanokvm. Czy na pewno chcesz teraz dokonać aktualizacji?',
        upgrade_tip_firmware:
          'Dostępna jest nowa wersja oprogramowania układowego. Czy na pewno chcesz teraz dokonać aktualizacji?',
        cancel: 'Anuluj'
        preview: 'Sprawdz aktualizacje',
        previewDesc: 'Uzyskaj wczesny dostęp do nowych funkcji i ulepszeń',
        previewTip:
          'Należy pamiętać, że wersje zapoznawcze mogą zawierać błędy lub niepełną funkcjonalność!',
        download: 'Ściągnij',
        install: 'Instaluj',
        changelog: 'Changelog',
        restart: 'Restart'
      },
      account: {
        title: 'Konto',
        webAccount: 'Nazwa konta Web',
        password: 'Hasło',
        updateBtn: 'Aktualizuj',
        logoutBtn: 'Wyloguj'
        logoutDesc: 'Czy chcesz się wylogować?',
        okBtn: 'Tak',
        cancelBtn: 'Nie'
      },
      kvmadmin: {
        title: 'Administrator NanoKVM',
        description: 'Batch management of NanoKVM devices',
        tip: 'This feature uses the mDNS protocol. Please make sure the mDNS is enabled on your device.',
        install: 'Install',
        start: 'Run',
        visit: 'Open',
        uninstall: 'Uninstall',
        attention: 'Attention',
        confirmUninstall: 'Are you sure to uninstall NanoKVM Admin?',
        clearData: 'This operation will delete all saved data!',
        installFailed: 'Install failed. Please try again.',
        startFailed: 'Service startup failed. Please try again.',
        okBtn: 'Yes',
        cancelBtn: 'No'
      }
    },
    error: {
      title: "Napotkaliśmy problem",
      refresh: 'Odświesz'
    },
    fullscreen: {
      toggle: 'Przełącz tryb pełnoekranowy'
    },
    menu: {
      collapse: 'Zwiń menu',
      expand: 'Rozwiń menu'
    }
  }
};

export default pl;
