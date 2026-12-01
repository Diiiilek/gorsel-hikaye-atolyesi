/* ==========================================================================
   Görsel Hikâye Atölyesi — Etkileşimli Ders Mantığı (5. Sınıf BTY)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigationAndProgress();
  initOutcomesModal();
  initCompareDemo();
  initProblemScenarioViewer();
  initElementsQuiz();
  initToolFilter();
  initInteractiveRubric();
  initClassroomActivities();
});

/* --------------------------------------------------------------------------
   1. Üst İlerleme Çubuğu, Aktif Bölüm Takibi ve Yukarı Çık
   -------------------------------------------------------------------------- */
function initNavigationAndProgress() {
  const scrollBar = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const pills = Array.from(document.querySelectorAll('.topic-pill'));
  const exploredCountEl = document.getElementById('exploredCount');
  const sections = pills
    .map(p => document.getElementById(p.dataset.section))
    .filter(Boolean);

  const visited = new Set();

  function updateVisitedUI() {
    if (exploredCountEl) {
      exploredCountEl.textContent = `${visited.size} / ${sections.length} Bölüm Keşfedildi`;
    }
    pills.forEach(p => {
      if (visited.has(p.dataset.section)) {
        p.classList.add('visited');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            visited.add(id);
            updateVisitedUI();
            pills.forEach(p => p.classList.toggle('active', p.dataset.section === id));
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );
    sections.forEach(sec => observer.observe(sec));
  }

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (scrollBar) scrollBar.style.width = `${pct}%`;
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 450);
  }, { passive: true });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   2. Kazanımlar Eşleştirme Modalı
   -------------------------------------------------------------------------- */
function initOutcomesModal() {
  const modal = document.getElementById('outcomesModal');
  const openBtn1 = document.getElementById('openOutcomesModal');
  const openBtn2 = document.getElementById('openOutcomesModal2');
  const closeBtn = document.getElementById('closeOutcomesModal');

  if (!modal) return;

  const openModal = () => modal.classList.add('open');
  const closeModal = () => modal.classList.remove('open');

  openBtn1?.addEventListener('click', openModal);
  openBtn2?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);

  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* --------------------------------------------------------------------------
   3. Bölüm 1: Görsel Hikâye vs. Sadece Yazı Karşılaştırması
   -------------------------------------------------------------------------- */
function initCompareDemo() {
  const buttons = document.querySelectorAll('[data-compare]');
  const visualEl = document.getElementById('compareVisual');
  const textEl = document.getElementById('compareText');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.compare;
      buttons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (visualEl && textEl) {
        visualEl.hidden = mode !== 'visual';
        textEl.hidden = mode !== 'text';
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Bölüm 3: Hikâye Konusu -> Örnek Senaryo Seçici
   -------------------------------------------------------------------------- */
function initProblemScenarioViewer() {
  const selector = document.getElementById('problemSelector');
  const summaryEl = document.getElementById('problemSummary');
  const tbody = document.getElementById('scenarioTableBody');
  if (!selector || !summaryEl || !tbody) return;

  const scenarios = {
    sosyal: {
      summary: '🤝 Sosyal Farkındalık: Okul bahçesindeki engelli rampasının önü eşyalarla kapatıldığı için zorlanan arkadaşlarına sınıfın empati kurarak destek olması.',
      rows: [
        {
          stage: '1. Sahne (Giriş)',
          visual: 'Okul bahçesindeki engelli rampasının önünde çantalar ve bisikletler bırakılmış. Tekerlekli sandalyeli Arda geçemediği için üzgün; Ela durumu fark ediyor.',
          bubble: '"Eyvah! Rampanın önü kapanmış, Arda bahçeye inemiyor!"'
        },
        {
          stage: '2. Sahne (Gelişme)',
          visual: 'Ela arkadaşlarına sesleniyor. Birlikte eşyaları düzenliyor ve rampa yanına "Engelli Rampasını Açık Bırakalım!" yazılı bir uyarı afişi asıyorlar.',
          bubble: '"Hemen yolu açalım ve herkesin dikkat etmesi için bilgilendirici afiş hazırlayalım!"'
        },
        {
          stage: '3. Sahne (Sonuç)',
          visual: 'Rampa tamamen açık. Arda gülümseyerek bahçeye iniyor ve tüm arkadaşlarıyla birlikte keyifle oyun oynuyor.',
          bubble: '"Engelleri birlikte kaldırırsak herkes özgürce hareket edebilir!"'
        }
      ]
    },
    cevre: {
      summary: '🌱 Çevre Bilinci: Teneffüs sonrası okul bahçesinde plastik şişelerin ve kâğıtların yere atılması üzerine öğrencilerin geri dönüşüm hareketi başlatması.',
      rows: [
        {
          stage: '1. Sahne (Giriş)',
          visual: 'Güneşli okul bahçesinde çimlerin üzerinde plastik şişeler ve buruşmuş kâğıtlar var. Defne şaşkın ve üzgün bir ifadeyle etrafa bakıyor.',
          bubble: '"Bahçemiz çöplerle dolmuş! Doğamızı korumak için harekete geçmeliyiz."'
        },
        {
          stage: '2. Sahne (Gelişme)',
          visual: 'Defne ve arkadaşları mavi (kâğıt), sarı (plastik) ve yeşil (cam) geri dönüşüm kutularını getirip atıkları tek tek ayırıyor.',
          bubble: '"Her atık doğru kutuya! Böylece doğayı ve canlıları koruyabiliriz!"'
        },
        {
          stage: '3. Sahne (Sonuç)',
          visual: 'Çiçeklerle dolu, tertemiz okul bahçesinde çocuklar gülümseyerek çak yapıyor.',
          bubble: '"Temiz çevre, mutlu gelecek! Geri dönüşüme sen de katıl!"'
        }
      ]
    },
    guvenlik: {
      summary: '🛡️ Dijital Güvenlik: Çevrim içi hesaplarda "123456" gibi zayıf şifre kullanılması ve bilinmeyen bağlantılara tıklama riskine karşı güvenli adımlar atılması.',
      rows: [
        {
          stage: '1. Sahne (Giriş)',
          visual: 'Kerem tablet başında endişeli. Ekranda "123456" şifresi ve "Ücretsiz hediye için hemen tıkla!" yazılı şüpheli bir pencere görünüyor.',
          bubble: '"Bu bağlantı çok şüpheli görünüyor, şifrem de çok kolay!"'
        },
        {
          stage: '2. Sahne (Gelişme)',
          visual: 'Kerem şüpheli pencereyi kapatıp öğretmenine danışıyor. Büyük-küçük harf, rakam ve işaretlerden oluşan güçlü bir şifre oluşturuyor.',
          bubble: '"Tanımadığım bağlantılara tıklamam, güçlü şifremi kimseyle paylaşmam!"'
        },
        {
          stage: '3. Sahne (Sonuç)',
          visual: 'Tablet ekranında parlayan yeşil bir güvenlik kalkanı simgesi görünüyor; Kerem güvenle ders çalışıyor.',
          bubble: '"Güçlü şifre ve bilinçli adımlarla internette güvendeyiz!"'
        }
      ]
    },
    saglik: {
      summary: '🍎 Sağlıklı Yaşam: Uzun süre hareketsiz kalıp paketli abur cubur tüketen bir öğrencinin yorgun hissetmesi, ardından dengeli beslenme ve spora başlaması.',
      rows: [
        {
          stage: '1. Sahne (Giriş)',
          visual: 'Mert masasında cips ve gazlı içeceklerle otururken esniyor, kendini çok yorgun ve halsiz hissediyor.',
          bubble: '"Neden bu kadar yorgunum? Oyun oynamaya bile enerjim kalmadı."'
        },
        {
          stage: '2. Sahne (Gelişme)',
          visual: 'Ailesiyle taze meyve-sebze tabağı hazırlıyor, bol su içiyor ve okul bahçesinde arkadaşlarıyla ip atlayıp hareket ediyor.',
          bubble: '"Dengeli beslenip hareket edince kendimi çok daha iyi hissediyorum!"'
        },
        {
          stage: '3. Sahne (Sonuç)',
          visual: 'Mert sabah dinç ve gülümseyerek okula geliyor, derste ve bahçede enerjik biçimde etkinliklere katılıyor.',
          bubble: '"Sağlıklı beslen, bol su iç, hareket et; her güne enerjiyle başla!"'
        }
      ]
    },
    tuketim: {
      summary: '🛒 Tüketim Kültürü: İhtiyacı olmadığı hâlde reklamını gördüğü her ürünü almak isteyen bir öğrencinin "istek ve ihtiyaç" ayrımını öğrenmesi.',
      rows: [
        {
          stage: '1. Sahne (Giriş)',
          visual: 'Zeynep’in masasında zaten sağlam kalemleri ve çantası var ama ekrandaki renkli reklamı görünce yenisini almak istiyor.',
          bubble: '"Bu yeni ışıklı kalem kutusu çok güzel, hemen almalıyım!"'
        },
        {
          stage: '2. Sahne (Gelişme)',
          visual: 'Zeynep defterine "İhtiyaçlarım" ve "İsteklerim" diye iki liste yapıyor; elindeki eşyaların sağlam olduğunu görüp harçlığını kumbarasına atıyor.',
          bubble: '"Önce gerçekten ihtiyacım var mı diye düşünmeliyim, israftan kaçınalım!"'
        },
        {
          stage: '3. Sahne (Sonuç)',
          visual: 'Zeynep düzenli masasında eşyalarını özenle kullanıyor ve biriktirdiği harçlıkla gerçekten ihtiyacı olan bir kitap alıyor.',
          bubble: '"Bilinçli tüketici istek ve ihtiyacını ayırır, kaynakları korur!"'
        }
      ]
    },
    siber: {
      summary: '💬 Dijital Bağımlılık ve Siber Zorbalıkla Mücadele: Gece geç saatlere kadar ekran başında kalıp oyun sohbetinde kırıcı mesajlarla karşılaşan bir öğrencinin doğru tepki vermesi.',
      rows: [
        {
          stage: '1. Sahne (Giriş)',
          visual: 'Efe saatlerce oyun oynadığı için gözleri yorulmuş. Sohbet penceresinde tanımadığı bir oyuncudan gelen kırıcı ve alaycı mesajlar görünüyor.',
          bubble: '"Hem çok uzun süre oynadım hem de bu kırıcı mesajlar beni çok üzdü!"'
        },
        {
          stage: '2. Sahne (Gelişme)',
          visual: 'Efe kırıcı kişiye karşılık vermeden onu engelliyor, durumu ailesine anlatıyor ve ekran süresi için günlük zaman planı hazırlıyor.',
          bubble: '"Siber zorbalığa sessiz kalmam, hemen büyüklerime bildiririm! Ekran süremi de dengelerim."'
        },
        {
          stage: '3. Sahne (Sonuç)',
          visual: 'Efe gündüz arkadaşlarıyla parkta oynuyor, akşam kısa ve güvenli sürede dijital etkinliğini yapıp kitap okuyor.',
          bubble: '"Saygılı iletişim kur, ekranı dengeli kullan, gerçek hayatı kaçırma!"'
        }
      ]
    },
    kultur: {
      summary: '🏛️ Kültürel Miras: Tarihî mekanlara ve geleneksel sanatlara sahip çıkmanın önemini fark eden öğrencilerin okulda farkındalık sergisi hazırlaması.',
      rows: [
        {
          stage: '1. Sahne (Giriş)',
          visual: 'Sınıfça tarihî bir çeşme ve müze gezisindeler. Bazı duvarlarda kalemle yazılmış yazılar olduğunu gören Can çok üzülüyor.',
          bubble: '"Tarihî eserlere yazı yazılmış! Bu miras hepimize emanet, korumalıyız."'
        },
        {
          stage: '2. Sahne (Gelişme)',
          visual: 'Öğretmenleri eşliğinde müze rehberini dinliyor; ebru, çini ve tarihî yapıları tanıtan renkli görsel hikâyeler hazırlıyorlar.',
          bubble: '"Tarihimizi ve geleneklerimizi öğrenip herkese doğru şekilde tanıtalım!"'
        },
        {
          stage: '3. Sahne (Sonuç)',
          visual: 'Okul koridorundaki sergide tüm öğrenciler afişleri ilgiyle inceliyor ve tarihî değerlere sahip çıkma sözü veriyor.',
          bubble: '"Geçmişimizi koruyalım, kültürel mirasımızı geleceğe taşıyalım!"'
        }
      ]
    }
  };

  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const closeLightboxBtn = document.getElementById('closeLightbox');

  const closeLightbox = () => lightbox?.classList.remove('open');
  closeLightboxBtn?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox?.classList.contains('open')) closeLightbox();
  });

  // Bölüm 6 kural görselleri için de aynı büyütme penceresini bağla
  document.querySelectorAll('.rule-visual-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxTitle) return;
      lightboxImg.src = btn.dataset.zoomSrc;
      lightboxTitle.textContent = btn.dataset.zoomTitle || 'Tasarım Kuralı Görseli';
      lightbox.classList.add('open');
    });
  });

  function renderScenario(key) {
    const data = scenarios[key];
    if (!data) return;
    const imgPath = `assets/scenes/${key}-strip.jpg`;
    summaryEl.textContent = data.summary;
    tbody.innerHTML = data.rows
      .map(
        (row, idx) => `
          <tr>
            <td><strong>${escapeHtml(row.stage)}</strong></td>
            <td>
              <button type="button" class="scene-thumb-btn" data-strip="${imgPath}" data-title="${escapeHtml(data.summary)}" aria-label="${escapeHtml(row.stage)} görselini büyüt">
                <span class="scene-thumb panel-${idx + 1}" style="background-image: url('${imgPath}');"></span>
                <span class="scene-zoom-hint">🔍 Büyüt</span>
              </button>
            </td>
            <td>${escapeHtml(row.visual)}</td>
            <td><span class="speech-bubble" style="display:inline-block;">${escapeHtml(row.bubble)}</span></td>
          </tr>
        `
      )
      .join('');

    tbody.querySelectorAll('.scene-thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!lightbox || !lightboxImg || !lightboxTitle) return;
        lightboxImg.src = btn.dataset.strip;
        lightboxTitle.textContent = btn.dataset.title;
        lightbox.classList.add('open');
      });
    });
  }

  selector.querySelectorAll('.problem-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      selector.querySelectorAll('.problem-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderScenario(chip.dataset.problem);
    });
  });

  renderScenario('sosyal');
}

/* --------------------------------------------------------------------------
   5. Bölüm 4: Etkileşimli Mini Oyun — 6 Temel Hikâye Unsuru (BTY.5.2.2.b)
   -------------------------------------------------------------------------- */
function initElementsQuiz() {
  const promptEl = document.getElementById('quizPrompt');
  const optionsWrap = document.getElementById('quizOptions');
  const feedbackEl = document.getElementById('quizFeedback');
  const scorePill = document.getElementById('quizScorePill');
  const nextBtn = document.getElementById('quizNextBtn');
  const restartBtn = document.getElementById('quizRestartBtn');

  if (!promptEl || !optionsWrap) return;

  const questions = [
    {
      text: '💬 "Robo ve sevimli kedisi Sarman..." (Kimler var?)',
      answer: 'Karakter',
      explain: 'Doğru! Hikâyede yer alan kahramanlarımız "Karakter" unsurudur.'
    },
    {
      text: '💬 "Ağaçlarla çevrili, geniş okul bahçesinde..." (Olay nerede geçiyor?)',
      answer: 'Yer (Mekân)',
      explain: 'Harika! Olayın geçtiği ortam "Yer (Mekân)" unsurudur.'
    },
    {
      text: '💬 "Güneşli bir öğleden sonra..." (Olay ne zaman yaşanıyor?)',
      answer: 'Zaman',
      explain: 'Süper! Olayın gerçekleştiği anı anlatan unsur "Zaman"dır.'
    },
    {
      text: '💬 "Oyun oynarken Sarman bir anda ortadan kayboluyor." (Ne yaşanıyor?)',
      answer: 'Olay',
      explain: 'Aferin! Hikâyede yaşanan gelişme "Olay" unsurudur.'
    },
    {
      text: '💬 "Robo her yere bakıyor ama Sarman’ı bir türlü bulamıyor." (Hangi problem ortaya çıkıyor?)',
      answer: 'Sorun',
      explain: 'Çok iyi! Karakterin karşılaştığı problem "Sorun" unsurudur.'
    },
    {
      text: '💬 "Robo izleri takip ederek Sarman’ı büyük ağacın altında uyurken buluyor." (Sorun nasıl çözülüyor?)',
      answer: 'Çözüm',
      explain: 'Tebrikler! Problemin aşılıp hikâyenin sonuca bağlanması "Çözüm" unsurudur.'
    }
  ];

  let current = 0;
  let score = 0;
  let answered = false;

  const optionBtns = Array.from(optionsWrap.querySelectorAll('.quiz-opt'));

  function loadQuestion() {
    answered = false;
    const q = questions[current];
    promptEl.textContent = `Soru ${current + 1} / ${questions.length}: ${q.text}`;
    feedbackEl.textContent = '';
    feedbackEl.style.color = '';
    nextBtn.hidden = true;
    restartBtn.hidden = true;

    optionBtns.forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('correct', 'wrong');
    });
  }

  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const q = questions[current];
      const chosen = btn.dataset.answer;

      optionBtns.forEach(b => {
        b.disabled = true;
        if (b.dataset.answer === q.answer) b.classList.add('correct');
      });

      if (chosen === q.answer) {
        score++;
        feedbackEl.textContent = `🎉 ${q.explain}`;
        feedbackEl.style.color = '#047857';
      } else {
        btn.classList.add('wrong');
        feedbackEl.textContent = `💡 Yaklaştın! Doğru cevap "${q.answer}". ${q.explain}`;
        feedbackEl.style.color = '#b45309';
      }

      scorePill.textContent = `Puan: ${score} / ${questions.length}`;

      if (current < questions.length - 1) {
        nextBtn.hidden = false;
      } else {
        restartBtn.hidden = false;
        feedbackEl.textContent += ` — Oyun bitti! Toplam ${score}/${questions.length} doğru yaptın! 🏆`;
      }
    });
  });

  nextBtn.addEventListener('click', () => {
    current++;
    loadQuestion();
  });

  restartBtn.addEventListener('click', () => {
    current = 0;
    score = 0;
    scorePill.textContent = `Puan: 0 / ${questions.length}`;
    loadQuestion();
  });

  loadQuestion();
}

/* --------------------------------------------------------------------------
   6. Bölüm 7: Tasarım Programları Filtresi
   -------------------------------------------------------------------------- */
function initToolFilter() {
  const filterBar = document.getElementById('toolFilterBar');
  const cards = Array.from(document.querySelectorAll('#toolsGrid .tool-card'));
  if (!filterBar) return;

  filterBar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach(card => {
        const cats = (card.dataset.category || '').split(' ');
        const match = cat === 'all' || cats.includes(cat);
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Bölüm 9: İnteraktif Değerlendirme Rubriği (BTY.5.2.2.ç & BTY.5.2.3.b)
   -------------------------------------------------------------------------- */
function initInteractiveRubric() {
  const tbody = document.getElementById('rubricBody');
  const scoreEl = document.getElementById('rubricScoreValue');
  const rankEl = document.getElementById('rubricRankTitle');
  const summaryEl = document.getElementById('rubricSummaryText');
  const tipsList = document.getElementById('improvementList');
  const resetBtn = document.getElementById('resetRubricBtn');
  const printBtn = document.getElementById('printRubricBtn');

  if (!tbody) return;

  const rows = Array.from(tbody.querySelectorAll('tr'));
  const scores = new Map();

  function updateResult() {
    let total = 0;
    const tips = [];

    rows.forEach(row => {
      const key = row.dataset.criterion;
      const val = scores.get(key);
      if (typeof val === 'number') {
        total += val;
        if (val <= 2 && row.dataset.tip) {
          tips.push(row.dataset.tip);
        }
      }
    });

    if (scoreEl) scoreEl.textContent = String(total);

    const completed = scores.size;
    if (completed === 0) {
      rankEl.textContent = 'Değerlendirmeye Başla! 🌟';
      summaryEl.textContent = 'Her ölçüt satırından çalışmana en uygun kutuyu seçtiğinde toplam puanın ve geliştirme önerilerin burada görünecek.';
      tipsList.hidden = true;
      tipsList.innerHTML = '';
      return;
    }

    if (completed < rows.length) {
      rankEl.textContent = `Harika Gidiyorsun! (${completed}/${rows.length} ölçüt seçildi)`;
      summaryEl.textContent = 'Tam sonucunu ve rozetini görmek için kalan satırlardan da seçim yap.';
    } else if (total >= 21) {
      rankEl.textContent = '🏆 Süper Görsel Hikâye Tasarımcısı!';
      summaryEl.textContent = 'Muhteşem! Hem hikâyen hem de görsellerin anlaşılabilirlik, bütünlük ve tasarım ilkelerini harika karşılıyor.';
    } else if (total >= 15) {
      rankEl.textContent = '⭐ Gelişmiş Tasarımcı — Çok İyi İş!';
      summaryEl.textContent = 'Görsel hikâyen oldukça başarılı! Aşağıdaki küçük düzeltmelerle çalışmanı daha da güçlendirebilirsin.';
    } else {
      rankEl.textContent = '🌱 Çırak Tasarımcı — Geliştirmeye Açık!';
      summaryEl.textContent = 'Güzel bir başlangıç yaptın! Unutma, bir tasarımı değerlendirmek eksiklerini fark edip geliştirmek için harika bir adımdır.';
    }

    if (tips.length > 0) {
      tipsList.hidden = false;
      tipsList.innerHTML = tips.map(t => `<li>💡 ${escapeHtml(t)}</li>`).join('');
    } else {
      tipsList.hidden = true;
      tipsList.innerHTML = '';
    }
  }

  rows.forEach(row => {
    const key = row.dataset.criterion;
    const buttons = Array.from(row.querySelectorAll('.rubric-cell-btn'));
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        scores.set(key, Number(btn.dataset.score));
        updateResult();
      });
    });
  });

  resetBtn?.addEventListener('click', () => {
    scores.clear();
    tbody.querySelectorAll('.rubric-cell-btn.selected').forEach(b => b.classList.remove('selected'));
    updateResult();
  });

  printBtn?.addEventListener('click', () => {
    window.print();
  });
}

/* --------------------------------------------------------------------------
   8. Söz Hakkı Sınıf Etkinlikleri (Bölüm 1, 2, 3, 5, 6, 7, 8)
   -------------------------------------------------------------------------- */
function initClassroomActivities() {
  // Bölüm 1 ve Bölüm 3: Kart bazlı kolay seçim etkinliği
  setupChoiceCards('act1Grid', 'act1ResetBtn');
  setupChoiceCards('act3Grid', 'act3ResetBtn');

  // Bölüm 2: Hangi Görsel Hikâye Biçimini Seçelim?
  setupQuickQuiz({
    prefix: 'act2',
    label: 'Soru',
    questions: [
      {
        text: '📢 "Okul panosuna tek bakışta dikkat çekecek bir Su Tasarrufu uyarısı asmak istiyoruz."',
        answer: 'Bilgilendirici Afiş',
        explain: 'Süper! Tek güçlü görsel ve kısa sloganla farkındalık oluşturmak için Bilgilendirici Afiş en doğrusudur.'
      },
      {
        text: '💬 "İki arkadaşın okul bahçesindeki konuşmalarını balonlarla kare kare anlatmak istiyoruz."',
        answer: 'Çizgi Roman',
        explain: 'Harika! Karakter diyaloglarını konuşma balonlarıyla anlatırken Çizgi Roman seçeriz.'
      },
      {
        text: '🎞️ "Canva’yı açmadan önce 1-2-3-4 karelik taslak sahne sıramızı planlamak istiyoruz."',
        answer: 'Hikâye Panosu',
        explain: 'Aferin! Tasarıma geçmeden önce sahneleri sırayla planlamak için Hikâye Panosu (Storyboard) kullanılır.'
      }
    ]
  });

  // Bölüm 5: Karışık Hikâyeyi Sıraya Diz! (Giriş -> Gelişme -> Sonuç)
  initOrderActivity();

  // Bölüm 6: Tasarım Dedektifi — Hatayı Bul!
  setupQuickQuiz({
    prefix: 'act6',
    label: 'Durum',
    questions: [
      {
        text: '🔎 "Ali afişinde sarı arka plan üzerine beyaz renkle başlık yazmış, arka sıradan hiç okunmuyor."',
        answer: 'Renk ve Kontrast',
        explain: 'Doğru! Açık zemin üzerine açık yazı yazılmaz; güçlü kontrast (zıtlık) için koyu yazı seçilmelidir.'
      },
      {
        text: '🔎 "Zeynep 1. karede kahramanını mavi robot çizmiş ama 2. karede bambaşka yeşil bir robot kullanmış."',
        answer: 'Karakter Tutarlılığı',
        explain: 'Harika! Aynı karakter hikâyenin tüm sahnelerinde benzer görünmelidir.'
      },
      {
        text: '🔎 "Mert konuşma balonuna 6 satırlık uzun bir paragraf yazmış ve balon karakterin yüzünü kapatmış."',
        answer: 'Konuşma Balonu ve Yazı',
        explain: 'Aferin! Konuşma balonları kısa ve öz olmalı, yazılar asla karakterin yüzünü kapatmamalıdır.'
      },
      {
        text: '🔎 "Ece kedi resmini yan kenarından tutup çekmiş, kedi hem çok basık hem de bulanık görünüyor."',
        answer: 'Boyut ve Kalite',
        explain: 'Süper! Görsellerin oranını bozmamak için köşeden büyütmeli ve net kaliteli görseller seçmeliyiz.'
      }
    ]
  });

  // Bölüm 7: Hangi Programı Önerirsin?
  setupQuickQuiz({
    prefix: 'act7',
    label: 'İstek',
    questions: [
      {
        text: '🙋 "Hazır konuşma balonları, yazılar ve şekillerle 3 karelik renkli bir görsel hikâye hazırlamak istiyorum."',
        answer: 'Canva',
        explain: 'Harika seçim! Yazı, şekil ve konuşma balonlarını bir arada düzenli kullanmak için Canva çok uygundur.'
      },
      {
        text: '🙋 "Eğlenceli fırçalar ve hazır damgalar kullanarak renkli çizimler yapmak istiyorum."',
        answer: 'Tux Paint',
        explain: 'Doğru! Renkli çizimler ve eğlenceli resimler için Tux Paint harika bir programdır.'
      },
      {
        text: '🙋 "Bilgisayarımda internet olmadan hızlıca basit şekiller çizip boyamak istiyorum."',
        answer: 'MS Paint',
        explain: 'Aferin! Basit çizimler yapmak ve şekiller oluşturmak için MS Paint çok pratiktir.'
      },
      {
        text: '🙋 "Bir fotoğrafın arka planını katmanlarla çok ayrıntılı biçimde düzenlemek istiyorum."',
        answer: 'GIMP',
        explain: 'Süper! Görseller üzerinde ayrıntılı düzenlemeler ve katman çalışmaları için GIMP kullanılır.'
      }
    ]
  });

  // Bölüm 8: Canva Fikir Turu (Rastgele Konu Çek)
  initCanvaIdeaDraw();
}

function setupChoiceCards(gridId, resetBtnId) {
  const grid = document.getElementById(gridId);
  const resetBtn = document.getElementById(resetBtnId);
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.tf-card'));

  cards.forEach(card => {
    const buttons = Array.from(card.querySelectorAll('.tf-btn'));
    const note = card.querySelector('.tf-note');
    const correct = card.dataset.correct;
    const explain = card.dataset.explain;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.choice;
        buttons.forEach(b => {
          b.disabled = true;
          if (b.dataset.choice === correct) b.classList.add('correct');
        });

        if (chosen === correct) {
          card.classList.add('solved-good');
          if (note) {
            note.textContent = `🎉 ${explain}`;
            note.style.color = '#047857';
          }
        } else {
          btn.classList.add('wrong');
          if (note) {
            note.textContent = `💡 Tekrar düşünelim: ${explain}`;
            note.style.color = '#b45309';
          }
        }
      });
    });
  });

  resetBtn?.addEventListener('click', () => {
    cards.forEach(card => {
      card.classList.remove('solved-good');
      card.querySelectorAll('.tf-btn').forEach(b => {
        b.disabled = false;
        b.classList.remove('correct', 'wrong');
      });
      const note = card.querySelector('.tf-note');
      if (note) note.textContent = '';
    });
  });
}

function setupQuickQuiz({ prefix, label, questions }) {
  const promptEl = document.getElementById(`${prefix}Prompt`);
  const optionsWrap = document.getElementById(`${prefix}Options`);
  const feedbackEl = document.getElementById(`${prefix}Feedback`);
  const progressEl = document.getElementById(`${prefix}Progress`);
  const nextBtn = document.getElementById(`${prefix}NextBtn`);
  const restartBtn = document.getElementById(`${prefix}RestartBtn`);
  if (!promptEl || !optionsWrap) return;

  const optionBtns = Array.from(optionsWrap.querySelectorAll('.quiz-opt'));
  let idx = 0;
  let answered = false;

  function render() {
    answered = false;
    const q = questions[idx];
    promptEl.textContent = q.text;
    if (progressEl) progressEl.textContent = `${label} ${idx + 1} / ${questions.length}`;
    if (feedbackEl) {
      feedbackEl.textContent = '';
      feedbackEl.style.color = '';
    }
    if (nextBtn) nextBtn.hidden = true;
    if (restartBtn) restartBtn.hidden = true;

    optionBtns.forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('correct', 'wrong');
    });
  }

  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const q = questions[idx];
      const chosen = btn.dataset.answer;

      optionBtns.forEach(b => {
        b.disabled = true;
        if (b.dataset.answer === q.answer) b.classList.add('correct');
      });

      if (chosen === q.answer) {
        feedbackEl.textContent = `🎉 ${q.explain}`;
        feedbackEl.style.color = '#047857';
      } else {
        btn.classList.add('wrong');
        feedbackEl.textContent = `💡 Yaklaştın! Doğru cevap "${q.answer}". ${q.explain}`;
        feedbackEl.style.color = '#b45309';
      }

      if (idx < questions.length - 1) {
        if (nextBtn) nextBtn.hidden = false;
      } else {
        if (restartBtn) restartBtn.hidden = false;
      }
    });
  });

  nextBtn?.addEventListener('click', () => {
    idx++;
    render();
  });

  restartBtn?.addEventListener('click', () => {
    idx = 0;
    render();
  });

  render();
}

function initOrderActivity() {
  const container = document.getElementById('act5Cards');
  const feedbackEl = document.getElementById('act5Feedback');
  const resetBtn = document.getElementById('act5ResetBtn');
  const switchBtn = document.getElementById('act5SwitchBtn');
  if (!container) return;

  const stories = [
    {
      name: 'Okul Bahçesinde Fidan',
      items: [
        { order: 2, text: 'Rüzgâr yüzünden yeni dikilen fidanın desteği eğildi; çocuklar hemen fidanı korumak için harekete geçti.' },
        { order: 3, text: 'Fidan yeniden dik durdu, toprağı sulandı ve tüm sınıf bahçede mutlu bir fotoğraf çekildi.' },
        { order: 1, text: 'Bahar sabahında 5/A sınıfı öğrencileri okul bahçesine küçük bir fidan dikmek için toplandı.' }
      ]
    },
    {
      name: 'Güvenli Şifre',
      items: [
        { order: 3, text: 'Artık hesabında yeşil güvenlik kalkanı parlıyordu; Kerem derslerini güvenle yapmaya devam etti.' },
        { order: 1, text: 'Kerem hafta sonu tabletinden ödev sitesine girmek için masasına oturdu.' },
        { order: 2, text: 'Şifresinin çok kolay olduğunu fark edince öğretmeninin öğrettiği gibi harf, rakam ve işaretlerle yeni şifre oluşturdu.' }
      ]
    }
  ];

  const labels = { 1: '1. Giriş ✓', 2: '2. Gelişme ✓', 3: '3. Sonuç ✓' };
  let storyIdx = 0;
  let expected = 1;

  function renderStory() {
    expected = 1;
    const story = stories[storyIdx];
    if (feedbackEl) {
      feedbackEl.textContent = `📖 Hikâye: "${story.name}" — Şimdi 1. Giriş kartına dokun!`;
      feedbackEl.style.color = '#3730a3';
    }

    container.innerHTML = story.items
      .map(
        item => `
          <button type="button" class="order-card" data-order="${item.order}">
            <span class="order-step-tag">Sıra Bekliyor</span>
            <span>${escapeHtml(item.text)}</span>
          </button>
        `
      )
      .join('');

    container.querySelectorAll('.order-card').forEach(card => {
      card.addEventListener('click', () => {
        const order = Number(card.dataset.order);
        if (order === expected) {
          card.classList.add('picked');
          card.disabled = true;
          const tag = card.querySelector('.order-step-tag');
          if (tag) tag.textContent = labels[order];
          expected++;

          if (expected === 2) {
            feedbackEl.textContent = '👏 Harika! Giriş tamam. Şimdi 2. Gelişme kartını seç!';
            feedbackEl.style.color = '#047857';
          } else if (expected === 3) {
            feedbackEl.textContent = '🌟 Süper gidiyorsun! Son olarak 3. Sonuç kartını seç!';
            feedbackEl.style.color = '#047857';
          } else {
            feedbackEl.textContent = '🎉 Tebrikler! Hikâyeyi Giriş → Gelişme → Sonuç sırasıyla mükemmel dizdin!';
            feedbackEl.style.color = '#047857';
          }
        } else {
          card.classList.add('shake-wrong');
          feedbackEl.textContent = `💡 Önce "${expected === 1 ? '1. Giriş (başlangıç)' : expected === 2 ? '2. Gelişme (sorun / olay)' : '3. Sonuç (çözüm)'}" kartını bulalım, tekrar dene!`;
          feedbackEl.style.color = '#b45309';
          setTimeout(() => card.classList.remove('shake-wrong'), 650);
        }
      });
    });
  }

  resetBtn?.addEventListener('click', renderStory);
  switchBtn?.addEventListener('click', () => {
    storyIdx = (storyIdx + 1) % stories.length;
    renderStory();
  });

  renderStory();
}

function initCanvaIdeaDraw() {
  const drawBtn = document.getElementById('act8DrawBtn');
  const topicEl = document.getElementById('act8Topic');
  const qEl = document.getElementById('act8Question');
  if (!drawBtn || !topicEl || !qEl) return;

  const prompts = [
    {
      topic: '🤝 Sosyal Farkındalık',
      q: 'Canva’da bu konu için 1. Giriş karesinde kahramanımız okulda hangi sorunu fark edebilir? Konuşma balonuna ne yazardın?'
    },
    {
      topic: '🌱 Çevre Bilinci',
      q: 'Canva’da çevre bilinci hikâyesi hazırlasan arka plana hangi mekânı ve hangi 3 nesneyi eklerdin?'
    },
    {
      topic: '🛡️ Dijital Güvenlik',
      q: 'Güçlü şifre veya güvenli internet hikâyesinde 3. Sonuç karesinde ekrana hangi sembolü (kalkan, kilit vb.) koyardın?'
    },
    {
      topic: '🍎 Sağlıklı Yaşam',
      q: 'Sağlıklı yaşam hikâyende 1. karedeki yorgun hâl ile 3. karedeki enerjik hâl için hangi renkleri seçerdin?'
    },
    {
      topic: '🛒 Tüketim Kültürü',
      q: 'İstek ve ihtiyaç ayrımını anlatan 2. Gelişme sahnesinde kahramanımız neye karar verebilir?'
    },
    {
      topic: '💬 Dijital Bağımlılık ve Siber Zorbalıkla Mücadele',
      q: 'Kırıcı bir mesajla karşılaşan karaktere 2. karede hangi doğru davranışı (engelle, büyüklerine bildir) çizdirirdin?'
    },
    {
      topic: '🏛️ Kültürel Miras',
      q: 'Kültürel mirasımızı tanıtacağın 3. Sonuç karesine ülkemizden hangi tarihî yapı veya sanatı eklemek isterdin?'
    }
  ];

  let idx = 1;
  drawBtn.addEventListener('click', () => {
    const item = prompts[idx % prompts.length];
    idx++;
    topicEl.textContent = item.topic;
    qEl.textContent = item.q;
  });
}

/* --------------------------------------------------------------------------
   Yardımcı Fonksiyon: Güvenli HTML Kaçış
   -------------------------------------------------------------------------- */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
