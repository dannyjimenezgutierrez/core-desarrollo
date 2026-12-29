<%@ page contentType="text/html;charset=windows-1252" import="com.fitbank.uci.server.jms.*,com.fitbank.uci.common.*,javax.jms.*,java.util.*,java.io.*"%>
<%
QueueManager q=null;
try{
String queue=request.getParameter("QUEUE");
String criteria=request.getParameter("CRITERIA");
String command=request.getParameter("COMMAND");
List l=null;
if(queue!=null)
{
  q=new QueueManager(queue);
  if(command!=null&&command.compareTo("C")==0){
    q.consume(criteria,-1);
  }
  l=q.browse(criteria);
}
else{
 queue="";
}
%>
<html>
  <head>
    <title>Browse de
      <%= queue%>
    </title>
    <script>
      function consumir(){
        document.all['COMMAND'].value='C';
        document.forms[0].submit();
      }
    </script>
    <style type="text/css">
<!--
body {
	font-family: Verdana, Arial, Helvetica, sans-serif;
	font-size: 8pt;
}
th {
	font-family: Verdana, Arial, Helvetica, sans-serif;
	font-size: 7pt;
	font-weight: bold;
	text-align: left;
}
td {
	font-family: Verdana, Arial, Helvetica, sans-serif;
	font-size: 7pt;
	text-align: left;
}
h2 {
	font-family: Verdana, Arial, Helvetica, sans-serif;
	font-size: 10pt;
	font-weight: bold;
	text-align: center;
}
textarea {
	font-family: "Courier New", Courier, monospace;
	font-size: 8pt;
}
-->
    </style>
</head>
  <body>
    <form method="POST" action="browse.jsp">
      <table width="331" height="134" align="center">
        <tr>
          <th width="104" height="20">Cola</th>
          <td >
            <select name="QUEUE" style="width:180">
             <%Iterator<String> it=QueueByGrouping.getInstance().getQueueNames().values().iterator();
               while(it.hasNext()){
              	 String qName=it.next();
             %>
              <option value="<%=qName%>" <%=(queue.compareTo(qName)==0)?"selected":""%> ><%=qName %></option>
              <%} %>
              <option value="MSGQueue" <%=(queue.compareTo("uciResponses")==0)?"selected":""%> >Mensajes</option>
            </select>          </td>
        </tr>
        <tr>
          <th height="20">Criterio</th>
          <td >
            <input type="TEXT" name="CRITERIA" style="width:180"/><input type="hidden" name="COMMAND"/>          </td>
        </tr>
        <tr>
          <td height="57" colspan="2" align="center">
            <input type="submit" name="Consultar" value="Consultar"style="width:45%; height:100%"/>
            <input type="button" name="Consumir" value="Consumir" onClick='JavaScript:consumir()' style="width:45%; height:100%"/></td>
        </tr>
      </table>
      <% if(l!=null){%>
      <h2>Mensajes en la Cola</h2>
      
        <% if(l.size()>0){%>
        El Número de mensajes encontrados en la Cola es: <%=l.size()%>
        <%
       int n=l.size();
       if(n>100){
        n=100;
       }
       for(int i=0;i<n;i++){
       ObjectMessage bm=(ObjectMessage)l.get(i);
       Serializable data=bm.getObject();                
       %>
      <table width="700" border="0" align="center" cellpadding="0" cellspacing="0">
        <tr>
          <td>
            <textarea style="width:700" readonly='readonly' ><%= data%></textarea>
          </td>
	  </tr>
	  <tr>
          <td>
            <table width="60%" align="center" cellpadding="0" cellspacing="0">
              <% Enumeration e=bm.getPropertyNames();
      while(e.hasMoreElements())
      {
       Object key=e.nextElement();
       Object data1=bm.getObjectProperty((String)key);
      %>
              <tr>
                <th width="31%">
                  <%= key%>
                </th>
                <td width="69%">
                  <%= data1%>
                </td>
              </tr>
              <% }%>
            </table>
          </td>
        </tr>
        <% }}else{%>
        <tr>
          <td align="center">No existen datos en la Cola <%=queue%></td>
        </tr>
        <% }%>
      </table>
      <% }%>
    </form>
  </body>
</html>
<%
if(q!=null)
q.close();
}catch(Exception e){
try{
if(q!=null)
q.close();
}catch(Exception e1){
e1.printStackTrace(System.err);
}

out.print(e.getMessage());
}%>
