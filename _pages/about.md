---
permalink: /
layout: default
---
<section class="section about" id="about">
  <div>
    <h2>About me</h2>
    <p>I’m a Ph.D. candidate in the <a href="https://www.polyu.edu.hk/dsai/">Department of Data Science and Artificial Intelligence</a> at <a href="https://www.polyu.edu.hk/">The Hong Kong Polytechnic University</a>. At <a href="https://www.mindlab-ai.com/team">MIND Lab</a>, I work with <a href="https://www.polyu.edu.hk/dsai/people/academic-staff/tankaychen/">Prof. Kay Chen Tan</a>, <a href="https://wuxingyu-ai.github.io/">Prof. Xingyu Wu</a>, and <a href="https://www.jibinwu.com/">Prof. Jibin Wu</a>.</p>
    <p>In 2023, I earned my M.S. in Control Science and Engineering from <a href="https://www.csu.edu.cn/">Central South University</a> and spent time as a visiting student at <a href="https://www.xjtu.edu.cn/">Xi’an Jiaotong University</a>. My earlier work focused on optimizing federated learning for next-generation communication systems.</p>
    <p>I welcome discussions about reusing large language models, AI for optimization, evolutionary computation, and federated learning for 6G and low Earth orbit satellites. <a href="mailto:{{ site.author.email }}">Email me ↗</a></p>
    <p class="wechat">For lab news and recruitment, follow <strong>MINDLAB POLYU</strong> on WeChat.</p>
  </div>
  <figure class="identity">
    <div class="portrait-frame"><img class="portrait" src="{{ '/images/yu-zhou.jpg' | relative_url }}" width="520" height="756" alt="Portrait of Yu Zhou"></div>
    <figcaption>{% include profile-icon.html name="location" %} Hong Kong SAR, China</figcaption>
  </figure>
</section>
<section class="section" id="research">
  <h2>Research interests</h2>
  <dl class="research-list">
    <div>
      <dt><svg viewBox="0 0 44 44" aria-hidden="true"><path d="m2 12 20-9 20 9-20 9zM2 21l20 9 20-9M2 30l20 9 20-9"/></svg>Foundation models</dt>
      <dd>Model merging and reuse, model selection, vision-language models, and collaboration between small and large models.</dd>
    </div>
    <div>
      <dt><svg viewBox="0 0 44 44" aria-hidden="true"><path d="M4 4v35h36M5 30l8-10m5-1 6 4m5-1 5-7"/><circle cx="15" cy="17" r="3"/><circle cx="27" cy="25" r="3"/><path d="M35 2q1 7 7 7-6 1-7 7-1-6-7-7 6 0 7-7Z"/></svg>AI for optimization</dt>
      <dd>Learning to optimize, selecting algorithms automatically, and using large language models to generate candidate solutions.</dd>
    </div>
    <div>
      <dt><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="9" cy="10" r="6"/><circle cx="35" cy="14" r="6"/><circle cx="18" cy="35" r="6"/><path d="m15 11 11 2-3-5m3 5-5 3M10 16l5 10-5-2m5 2 2-5m14-2-8 9 1-6m-1 6 6-1"/></svg>Causal learning</dt>
      <dd>Causal discovery with language models, evaluation of causal reasoning, and machine learning based on causality.</dd>
    </div>
    <div>
      <dt><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="7"/><circle cx="22" cy="5" r="4"/><circle cx="6" cy="17" r="4"/><circle cx="12" cy="37" r="4"/><circle cx="38" cy="17" r="4"/><circle cx="32" cy="37" r="4"/><path d="M22 9v6M10 18l5 2m14 0 5-2M14 34l4-6m8 0 4 6"/></svg>Federated learning</dt>
      <dd>Communication efficiency, incentive mechanisms, and differences in data and models across distributed clients.</dd>
    </div>
    <div>
      <dt><svg viewBox="0 0 44 44" aria-hidden="true"><g transform="rotate(-32 22 22)"><ellipse cx="22" cy="22" rx="22" ry="15"/><ellipse cx="22" cy="22" rx="15" ry="10"/><ellipse cx="22" cy="22" rx="8" ry="5"/><circle cx="22" cy="22" r="1"/></g></svg>Evolutionary optimization</dt>
      <dd>Evolutionary algorithms for multi-objective, bilevel, and transfer optimization.</dd>
    </div>
  </dl>
</section>
{% include news-photos.html %}
<section class="section" id="selected-publications">
  <div class="section-heading"><h2>Selected publications</h2><a href="#publications">All publications <span aria-hidden="true">↓</span></a></div>
  {% include selected-publications.html %}
  <p class="corresponding">* Corresponding author.</p>
</section>
<section class="section" id="publications">
  <h2>All publications</h2>
  {% include publications.html %}
</section>
<section class="section" id="education">
  <h2>Education &amp; experience</h2>
  <div class="education-list">
    <div class="education-item">
      <div class="dates">2023 — Present</div>
      <div class="education-school">
        <img class="university-emblem university-emblem-polyu" src="{{ '/images/universities/polyu.jpg' | relative_url }}" width="52" height="52" alt="" loading="lazy" decoding="async">
        <div><h3>The Hong Kong Polytechnic University</h3><p class="degree">Ph.D. Candidate</p><p>Supervisors: <a href="https://www.polyu.edu.hk/dsai/people/academic-staff/tankaychen/">Prof. Kay Chen Tan</a> and <a href="https://wuxingyu-ai.github.io/">Prof. Xingyu Wu</a></p></div>
      </div>
    </div>
    <div class="education-item">
      <div class="dates">2023</div>
      <div class="education-school">
        <img class="university-emblem" src="{{ '/images/universities/xjtu.png' | relative_url }}" width="52" height="52" alt="" loading="lazy" decoding="async">
        <div><h3>Xi'an Jiaotong University</h3><p class="degree">Visiting Student</p><p>School of Information and Communications Engineering</p><p>Supervisor: <a href="https://scholar.google.com.hk/citations?user=yvQhDoMAAAAJ&amp;hl=zh-CN">Prof. Lei Lei</a></p></div>
      </div>
    </div>
    <div class="education-item">
      <div class="dates">2020 — 2023</div>
      <div class="education-school">
        <img class="university-emblem" src="{{ '/images/universities/csu.png' | relative_url }}" width="52" height="52" alt="" loading="lazy" decoding="async">
        <div><h3>Central South University</h3><p class="degree">M.S., Control Science and Engineering</p><p>Department of Artificial Intelligence, School of Automation</p><p>Supervisor: <a href="https://faculty.csu.edu.cn/wangyong/zh_CN/index.htm">Prof. Yong Wang</a></p></div>
      </div>
    </div>
    <div class="education-item">
      <div class="dates">2016 — 2020</div>
      <div class="education-school">
        <img class="university-emblem" src="{{ '/images/universities/swpu.jpg' | relative_url }}" width="52" height="52" alt="" loading="lazy" decoding="async">
        <div><h3>Southwest Petroleum University</h3><p class="degree">B.S., Automation</p><p>School of Electrical Engineering and Information</p><p>GPA: 3.91 · Rank: 3 / 178</p></div>
      </div>
    </div>
  </div>
</section>
<section class="section" id="projects">
  <h2>Research projects</h2>
  <article class="project"><div class="project-header"><h3>Towards Adaptive Pretrained Vision-Language Foundation Models for Medical Image Analysis</h3><span class="dates">Sep 2025 — Present</span></div><span class="role">Project participant</span><p>Research Grants Council (RGC), Senior Research Fellow Scheme. <a href="https://awards.ugc.edu.hk/awardees/kay-chen-tan-2025">Details ↗</a></p></article>
  <article class="project"><div class="project-header"><h3>Research on Incentive Mechanisms for Federated Learning over Wireless Communications</h3><span class="dates">Jan 2022 — Apr 2023</span></div><span class="role">Project leader</span><p>Fundamental Research Funds for the Central Universities, Central South University. Grant 2022ZZTS0685.</p></article>
</section>
<section class="section" id="awards">
  <h2>Honors &amp; awards</h2>
  <ul class="awards-list">
    <li><time datetime="2026-03">Mar 2026</time><span><strong>Outstanding Work by Students</strong>, The Hong Kong Polytechnic University. <a href="https://ows.lib.polyu.edu.hk/s/ows/page/evolutionary-excellence-bridging-the-gap-in-multilingual-ai">Details ↗</a></span></li>
    <li><time datetime="2025-11">Nov 2025</time><span><strong>Best Poster Candidate</strong>, International Conference on Machine Intelligence and Nature-Inspired Computing (MIND).</span></li>
    <li><time datetime="2025-01">Jan 2025</time><span><strong>First Prize Winner</strong>, IEEE CIS FLAME Technical Challenge 2024. <a href="https://www.polyu.edu.hk/dsai/news-and-events/news/2025/20250113-ieee/">Details ↗</a></span></li>
    <li><time datetime="2024-06">Jun 2024</time><span><strong>Best Poster Presentation Award</strong>, COMP 50th Anniversary Research Student Conference, PolyU. <a href="https://www.polyu.edu.hk/comp/news-and-events/news/2024/0626_research-student-conference/">Details ↗</a></span></li>
    <li><time datetime="2022-10">Oct 2022</time><span><strong>Outstanding Paper</strong>, Hunan Province Graduate Innovation Conference.</span></li>
    <li><time datetime="2022-01">Jan 2022</time><span><strong>Second Prize</strong>, China Post-graduate Mathematical Contest in Modeling.</span></li>
    <li><time datetime="2020-10">Oct 2020</time><span><strong>China National Petroleum Corporation Scholarship.</strong></span></li>
    <li><time datetime="2019-05">May 2019</time><span><strong>Meritorious Winner</strong>, Mathematical Contest in Modeling (MCM).</span></li>
    <li><time datetime="2018-12">Dec 2018</time><span><strong>First Prize</strong>, China Undergraduate Mathematical Contest in Modeling.</span></li>
  </ul>
</section>
<section class="section" id="service">
  <h2>Professional service</h2>
  <div class="service-columns">
    <div class="service-committee">
      <h3>Program committee</h3>
      <div class="committee-content">
        <ul><li>AAAI 2025, 2026, 2027</li><li>NeurIPS 2025, 2026</li><li>ICLR 2025, 2026, 2027</li></ul>
        <a class="visitor-counter" href="https://s01.flagcounter.com/more/Zv" target="_blank" rel="noopener noreferrer" aria-label="View visitor statistics by country on Flag Counter">
          <img src="https://s01.flagcounter.com/count2/Zv/bg_FFFFFF/txt_252E36/border_FFFFFF/columns_1/maxflags_8/viewers_0/labels_0/pageviews_1/flags_0/percent_1/" alt="Visitors by country and total pageviews" decoding="async" referrerpolicy="strict-origin-when-cross-origin">
        </a>
      </div>
    </div>
    <div><h3>Journal reviewer</h3><ul><li>IEEE Journal on Selected Areas in Communications</li><li>IEEE Transactions on Evolutionary Computation</li><li>IEEE Transactions on Systems, Man, and Cybernetics: Systems</li><li>IEEE Transactions on Wireless Communications</li><li>IEEE Transactions on Cognitive and Developmental Systems</li><li>IEEE Internet of Things Journal</li><li>IEEE Computational Intelligence Magazine</li><li>IEEE Communications Magazine</li><li>Information Processing &amp; Management</li><li>Pattern Recognition</li></ul></div>
  </div>
</section>
