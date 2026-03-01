<template>
  <SkeletionNavbar v-if="$store.state && $store.state.loadding"></SkeletionNavbar>
  <section v-else id="copyright-section" class="py-5 text-light">
    <div class="container">
      <div class="row">
        <div class="col-md-8">
          <p class="lead">
            Address : {{$store?.state?.siteData?.address}}
            <br>
            Phone: {{$store?.state?.siteData?.phone}}
            <br>
            Emai: {{$store?.state?.siteData?.email}}
            <br>
            Saturday – Thursday: 10.00 AM – 6.00 PM
          </p>

          <p class="lead">&copy; {{$store?.state?.siteData?.title}}</p>
        </div>

        <div class="col-md-4 text-right">

          <ul class="list-inline social">
             <li class="list-item text-right">

              <a target="_blank" :href="socialLinks.facebook">
                <i class="fa fa-facebook"></i>
              </a>
              <a target="_blank" :href="socialLinks.youtube">
                <i class="fa fa-youtube"></i>
              </a>
              <a target="_blank" :href="socialLinks.linkedin">
                <i class="fa fa-linkedin"></i>
              </a>
              <a :href="socialLinks.contact">
                <i class="fa fa-envelope"></i>
              </a>
            </li>
           </ul>
          <p>{{descripton}}</p>
          <p>
            <span v-for="(NavChild, id) in footNav" :key="NavChild.title">
              <a :href="NavChild.link" target="_blank" v-if="NavChild.link.startsWith('http')" class="text-white">{{NavChild.title}}</a>
              <router-link v-else :to="NavChild.link" class="text-white">{{NavChild.title}}</router-link>
              <span v-if="id < footNav.length - 1"> | </span>
            </span>
          </p>

        </div>
      </div>
    </div>
  </section>
</template>

<script>
import SkeletionNavbar from "../SkeletionNavbar.vue";
export default {
  name: 'FooterPage',
  data () {
    return {
      socialLinks : {
        facebook  : "https://www.facebook.com/",
        youtube   : "https://youtube.com/",
        linkedin  : "https://www.linkedin.com/",
        contact   : "/contact"
      },
      footNav : [
          {title : "About", link : ""},
          {title : "Terms of Service", link : ""},
          {title : "Privacy Policy", link : ""},
          {title : "Contact", link : ""}
      ],
      descripton : "Study at university in the UK – AHZ: Global Branches: UK Head Office | Nigeria | China | Singapore | India | Bangladesh"
    }
  },
  components : {
    SkeletionNavbar
  }
}
</script>

<style lang="css" scoped>
</style>