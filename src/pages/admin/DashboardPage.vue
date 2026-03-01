<template>
  <div class="col-md-10">
        <div class="m-2 my-4">
          <div class="card my-2">
            <div class="card-body">
            <div style="overflow: hidden;">
              <h3 class="float-left">Home Page</h3>
              <h3 class="float-right"><button class="btn btn-primary" id="modalShow">Add New</button></h3>
            </div>
            <hr>
            <table id="example" class="table table-striped table-responsive-sm">
              <thead>
                <tr>
                  <th width="10%">SL</th>
                  <th width="20%">Name</th>
                  <th width="20%">Parent</th>
                  <th width="20%">priority</th>
                  <th width="10%">Link</th>
                  <th width="10%">Status</th>
                  <th width="10%">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Accessories</td>
                  <td>N/A</td>
                  <td>2</td>
                  <td><a href="#" target="_blank">View</a></td>
                  <td><span class="badge bg-success">Active</span></td>
                  <td><i class="fa fa-edit"></i></td>
                </tr>
              </tbody>
            </table>
            {{$store.state.siteData}}
            </div>
          </div>
        </div>
  </div>
</template>

<script>
export default {

  name: 'DashboardPage',

  data () {
    return {

    }
  },
  created(){
    document.title = "Dashboard List"
  }
}
</script>

<style lang="css" scoped>
</style>